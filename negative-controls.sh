#!/usr/bin/env bash
# Negative controls: plants one deliberate bug at a time in a scratch copy
# and checks that the test suite fails. A planted bug that the tests miss
# means a rule is not really tested.
#
# Usage: ./negative-controls.sh   (run from the project folder after npm ci)

set -u
cd "$(dirname "$0")"
ROOT="$(pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

caught=0
missed=0
broken=0

# Runs the tests in the scratch copy with colour switched off: CI runners turn
# colour on, and colour codes would hide the "Tests N failed" summary line.
run_tests() {
  env -u FORCE_COLOR NO_COLOR=1 npx vitest run > "$WORK/log.txt" 2>&1
}

# plant <description> <file> <perl substitution>
# plant_bytes <description> <file> <node code>   (edits a binary file; the code gets `b`, a Buffer)
plant() {
  apply_and_test "$1" "$2" perl "$3"
}

plant_bytes() {
  apply_and_test "$1" "$2" node "$3"
}

apply_and_test() {
  local description="$1" file="$2" tool="$3" change="$4"
  rm -rf "$WORK/copy"
  mkdir -p "$WORK/copy"
  tar --exclude=node_modules --exclude=.next -cf - . | tar -xf - -C "$WORK/copy"
  ln -s "$ROOT/node_modules" "$WORK/copy/node_modules"

  local before after
  before="$(cksum < "$WORK/copy/$file")"
  if [ "$tool" = perl ]; then
    perl -0pi -e "$change" "$WORK/copy/$file"
  else
    node -e "const fs=require('fs');const f=process.argv[1];let b=fs.readFileSync(f);$change;fs.writeFileSync(f,b);" "$WORK/copy/$file"
  fi
  after="$(cksum < "$WORK/copy/$file")"
  if [ "$before" = "$after" ]; then
    echo "SETUP ERROR: the bug for \"$description\" did not apply to $file"
    missed=$((missed + 1))
    return
  fi

  if (cd "$WORK/copy" && run_tests); then
    echo "MISSED: $description"
    missed=$((missed + 1))
  elif perl -pe 's/\e\[[0-9;]*m//g' "$WORK/log.txt" | grep -qE 'Tests +[1-9][0-9]* failed'; then
    echo "caught: $description"
    caught=$((caught + 1))
  else
    # The run failed without any test failing (a broken setup or a file that won't load): proves nothing.
    echo "BROKEN: $description (the test run did not complete; last lines below)"
    tail -5 "$WORK/log.txt"
    broken=$((broken + 1))
  fi
}

# Baseline: the unchanged project must pass, or every "caught" below would be meaningless.
rm -rf "$WORK/copy"; mkdir -p "$WORK/copy"
tar --exclude=node_modules --exclude=.next -cf - . | tar -xf - -C "$WORK/copy"
ln -s "$ROOT/node_modules" "$WORK/copy/node_modules"
if ! (cd "$WORK/copy" && run_tests); then
  echo "STOP: the unchanged project does not pass its tests:"; tail -10 "$WORK/log.txt"; exit 1
fi
echo "baseline: unchanged project passes"

plant "salon open on Sundays and Mondays" \
  src/lib/salon.ts 's/OPEN_DAYS = \[2, 3, 4, 5, 6\]/OPEN_DAYS = [0, 1, 2, 3, 4, 5, 6]/'
plant "booking window off by one day" \
  src/lib/booking.ts 's/daysAhead > SALON\.bookingWindowDays/daysAhead >= SALON.bookingWindowDays/'
plant "yesterday accepted as a booking day" \
  src/lib/booking.ts 's/daysAhead < 0/daysAhead < -1/'
plant "impossible dates such as 30 February accepted" \
  src/lib/booking.ts 's/\) \{\n    return null;\n  \}\n  return time;/) {\n  }\n  return time;/'
plant "\"today\" taken from the server clock (UTC), not the salon" \
  src/lib/booking.ts 's/timeZone,\n    year/timeZone: "UTC",\n    year/'
plant "Saturday evening slots allowed" \
  src/lib/booking.ts 's/=== SATURDAY/=== 99/'
plant "badly formed emails accepted" \
  src/lib/booking.ts 's/!EMAIL_PATTERN\.test\(email\)/false/'
plant "spam trap ignored" \
  src/lib/booking.ts 's/input\.website\.trim\(\) !== ""/false/'
plant "typed values lost after an error" \
  src/app/actions.ts 's/name: input\.name,\n/name: "",\n/'
plant "errors no longer linked to their fields for screen readers" \
  src/components/BookingForm.tsx 's/"aria-describedby": `\$\{field\}-error`//'
plant "service and time choices cleared after an error" \
  src/components/BookingForm.tsx 's/          key=\{`(service|time)-\$\{reply\}`\}\n//g'
plant "demo label removed from the page" \
  src/app/page.tsx 's/Portfolio sample: an invented business/A hair salon/'

plant_bytes "one byte of the hero photo changed" \
  public/images/salon-hero.jpg 'b[b.length-100]^=0xff'
plant_bytes "EXIF metadata added back into the hero photo" \
  public/images/salon-hero.jpg 'b=Buffer.concat([b.subarray(0,2),Buffer.from([0xff,0xe1,0,8,0x45,0x78,0x69,0x66,0,0]),b.subarray(2)])'
plant "hero photo description emptied" \
  src/lib/photos.ts 's/alt: "A client with glossy[^"]*"/alt: ""/'
plant_bytes "one byte of a stylist photo changed" \
  public/images/stylist-mara.jpg 'b[b.length-100]^=0xff'
plant_bytes "one byte of a logo file changed" \
  public/images/brand/velloway-wordmark.svg 'b[b.length-20]^=0x01'
plant "script slipped into a logo file" \
  public/images/brand/velloway-icon.svg 's#</svg>#<script>alert(1)</script></svg>#'
plant "muted text colour too pale to read" \
  src/app/globals.css 's/--muted: #5f5a55;/--muted: #9a948f;/'
plant "phone booking bar pointing away from the booking form" \
  src/app/page.tsx 's/(book-bar">\s*<a href=")#book/${1}#top/'
plant "menu link to a section that does not exist" \
  src/app/page.tsx 's/href="#stylists"/href="#team"/'
plant "stylists shown without their role" \
  src/app/page.tsx 's#<p className="role">\{stylist\.role\}</p>##'
plant "booking steps showing the wrong booking window" \
  src/lib/salon.ts 's/up to \$\{SALON\.bookingWindowDays\} days ahead/up to 30 days ahead/'
plant "hero tag showing the wrong price" \
  src/app/page.tsx 's/\{featured\.price\}/\$45/'
plant "inline scripts allowed by the security policy" \
  src/proxy.ts "s/'strict-dynamic'\\$\\{/'strict-dynamic' 'unsafe-inline'\\$\\{/"
plant "the same nonce reused on every visit" \
  src/proxy.ts 's/crypto\.getRandomValues\(bytes\);/bytes.fill(7);/'
plant "security policy not sent to the browser" \
  src/proxy.ts 's/  response\.headers\.set\("Content-Security-Policy", csp\);\n//'
plant "page framing allowed (clickjacking)" \
  src/proxy.ts "s/\"frame-ancestors 'none'\"/\"frame-ancestors *\"/"
plant "camera switched on in the Permissions-Policy" \
  src/lib/security-headers.ts 's/"camera=\(\)"/"camera=(self)"/'
plant "framework name sent in a response header" \
  next.config.ts 's/poweredByHeader: false/poweredByHeader: true/'
plant "security policy skipped on the home page" \
  src/proxy.ts 's#source: "/\(\(\?!#source: "/((?!$|#'
plant "Instagram and Facebook links removed" \
  src/app/page.tsx 's#<a href="\#main">Instagram</a>#<span>Instagram</span>#'

echo
echo "$caught caught, $missed missed, $broken broken"
[ "$missed" -eq 0 ] && [ "$broken" -eq 0 ]
