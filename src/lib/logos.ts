// The salon's logo files: plain vector shapes with no text, scripts or
// links inside. Each file is pinned by its SHA-256 hash in the tests.

export type Logo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sha256: string;
};

export const LOGOS = {
  icon: {
    src: "/images/brand/velloway-icon.svg",
    width: 200,
    height: 200,
    alt: "Velloway icon",
    sha256: "15aea79f02a63d1bd39ebf751f8a86ad8c9611bbaf1edc446e93012335f284a0",
  },
  wordmark: {
    src: "/images/brand/velloway-wordmark.svg",
    width: 222,
    height: 50,
    alt: "Velloway Hair Studio",
    sha256: "c808f93bf8b4cd76911be217d740a18f81cadc49c14d451daba2fdbfc6e3e0ab",
  },
  logoReversed: {
    src: "/images/brand/velloway-logo-reversed.svg",
    width: 230,
    height: 150,
    alt: "Velloway Hair Studio",
    sha256: "18a7bfd9dc33e0fe014b8741ffb477dcd85f76ea1c34e7089e255fb557ab3482",
  },
} as const satisfies Record<string, Logo>;
