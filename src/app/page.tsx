import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";
import { Photo } from "@/components/Photo";
import { LOGOS } from "@/lib/logos";
import { PHOTOS } from "@/lib/photos";
import { BOOKING_STEPS, HOURS, OPENING_HOURS, RESULTS, SALON, SERVICES, STYLISTS } from "@/lib/salon";

const featured = SERVICES[0];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <p className="demo-banner">Portfolio sample: an invented business, made by jdcreative.studiodesign</p>

      <header className="container site-header">
        <a href="#main" className="brand" aria-label={`${SALON.name}, back to the top`}>
          <Image
            src={LOGOS.wordmark.src}
            alt={LOGOS.wordmark.alt}
            width={LOGOS.wordmark.width}
            height={LOGOS.wordmark.height}
            className="brand-wordmark"
          />
        </a>
        <nav aria-label="Main">
          <a href="#services">Services</a>
          <a href="#stylists">Stylists</a>
          <a href="#results">Results</a>
          <a href="#visit">Visit</a>
          <a href="#book" className="button button-primary button-small">
            Book now
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="container hero" aria-labelledby="hero-title">
          <div className="hero-text">
            <p className="eyebrow">Hair studio</p>
            <h1 id="hero-title">Sharp cuts. Bold colour. No rush.</h1>
            <p className="lead">Every appointment includes a consultation. Prices are fixed before we start.</p>
            <div className="actions">
              <a href="#book" className="button button-primary">
                Book a visit
              </a>
              <a href="#services" className="button button-outline">
                See prices
              </a>
            </div>
            <p className="open">Open Tuesday to Saturday</p>
          </div>
          <div className="hero-media">
            <Photo photo={PHOTOS["salon-hero"]} sizes="(max-width: 760px) 300px, 480px" className="hero-photo" eager />
            <p className="hero-tag">
              <b>{featured.name}</b>
              {featured.description.split(",").slice(0, -1).join(",")}, {featured.price}
            </p>
          </div>
        </section>

        <section id="services" className="services" aria-labelledby="services-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Services</p>
                <h2 id="services-title">The menu</h2>
              </div>
              <p className="muted">Every appointment includes a consultation. Prices are fixed before we start.</p>
            </div>
            <ul className="service-list" aria-label="Services and prices">
              {SERVICES.map((service) => (
                <li key={service.id} className="card">
                  <span className="card-arch" aria-hidden="true" />
                  <h3>{service.name}</h3>
                  <p className="muted">{service.description}</p>
                  <p className="price">{service.price}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="studio" aria-labelledby="studio-title">
          <div className="container studio-grid">
            <Photo photo={PHOTOS["salon-studio"]} sizes="(max-width: 760px) 100vw, 600px" className="studio-photo" />
            <div className="studio-text">
              <p className="eyebrow">The studio</p>
              <h2 id="studio-title">No rush, start to finish</h2>
              <p>A calm room and time set aside for every appointment.</p>
              <a href="#book" className="button button-light">
                Book a visit
              </a>
            </div>
          </div>
        </section>

        <section id="stylists" className="stylists" aria-labelledby="stylists-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Stylists</p>
                <h2 id="stylists-title">Meet the team</h2>
              </div>
              <p className="muted">Two stylists: one for colour, one for cutting and finish.</p>
            </div>
            <ul className="people" aria-label="The stylists">
              {STYLISTS.map((stylist) => (
                <li key={stylist.name} className="person">
                  <Photo
                    photo={PHOTOS[stylist.photo]}
                    sizes="(max-width: 760px) 120px, 240px"
                    className="person-photo"
                  />
                  <div>
                    <h3>{stylist.name}</h3>
                    <p className="role">{stylist.role}</p>
                    <p className="muted">{stylist.about}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="results" className="results" aria-labelledby="results-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Results</p>
                <h2 id="results-title">Colour, cut and finish</h2>
              </div>
              <a href="#book" className="button button-primary">
                Book a visit
              </a>
            </div>
            <ul className="shots" aria-label="Results">
              {RESULTS.map((result) => (
                <li key={result.label} className="shot">
                  <Photo
                    photo={PHOTOS[result.photo]}
                    sizes="(max-width: 760px) 100vw, (max-width: 1200px) 33vw, 370px"
                    className="shot-photo"
                  />
                  <p>{result.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="steps" aria-labelledby="steps-title">
          <div className="container">
            <h2 id="steps-title">Booking takes a minute</h2>
            <ol className="step-list">
              {BOOKING_STEPS.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="book" className="book-section" aria-labelledby="book-title">
          <div className="container">
            <div className="book-card">
              <Photo photo={PHOTOS["booking-cut"]} sizes="(max-width: 1100px) 100vw, 520px" className="book-photo" />
              <div className="book-panel">
                <p className="eyebrow">Book in a minute</p>
                <h2 id="book-title">Book a visit</h2>
                <p className="muted">Choose a service and a day. We confirm by email within the hour.</p>
                <dl className="hours">
                  {OPENING_HOURS.map((row) => (
                    <div key={row.days}>
                      <dt>{row.days}</dt>
                      <dd>{row.time}</dd>
                    </div>
                  ))}
                </dl>
                <BookingForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="visit" className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <Image
              src={LOGOS.logoReversed.src}
              alt={LOGOS.logoReversed.alt}
              width={LOGOS.logoReversed.width}
              height={LOGOS.logoReversed.height}
              className="footer-logo"
            />
            <div>
              <h2 className="footer-heading">Visit</h2>
              {SALON.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div>
              <h2 className="footer-heading">Hours</h2>
              {HOURS.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="map" aria-hidden="true">
              <i className="road road-a" />
              <i className="road road-b" />
              <i className="road road-c" />
              <i className="road road-d" />
              <b className="pin" />
            </div>
          </div>
          <div className="footer-base">
            <p>{SALON.name}</p>
            <ul className="social" aria-label="Social media (demo links)">
              <li>
                <a href="#main">Instagram</a>
              </li>
              <li>
                <a href="#main">Facebook</a>
              </li>
            </ul>
            <p>Demo site by jdcreative.studiodesign</p>
          </div>
        </div>
      </footer>

      <div className="book-bar">
        <a href="#book" className="button button-primary">
          Book now
        </a>
      </div>
    </>
  );
}
