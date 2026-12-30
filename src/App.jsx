import React, { useEffect, useRef, useState } from "react";

const phone = import.meta.env.VITE_PHONE;
const altPhone = import.meta.env.VITE_ALT_PHONE;
const email = import.meta.env.VITE_EMAIL;
const formatPhone = (number) =>
  "+" + number.replace(/(\d+)(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4");
const instagram = import.meta.env.VITE_INSTAGRAM;
const instagramUrl = "https://www.instagram.com/" + instagram + "/";
const whatsapp = "https://wa.me/" + phone;
function kigaliNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Kigali",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const values = Object.fromEntries(
    parts.filter((p) => p.type !== "literal").map((p) => [p.type, p.value]),
  );
  return {
    date: values.year + "-" + values.month + "-" + values.day,
    time: values.hour + ":" + values.minute,
  };
}

function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="header">
        <div className="container nav">
          <a className="brand" href="#" aria-label="KALISA Pascal home">
            <span className="brand-mark" aria-hidden="true">
              KP
            </span>
            <span>
              <strong>
                KALISA<span className="brand-light"> Pascal</span>
              </strong>
              <small>YOUR DRIVER IN RWANDA</small>
            </span>
          </a>
          <nav aria-label="Main navigation" className="navigation">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="button button-outline header-book" href="#book">
            Book a ride
          </a>
          <button
            type="button"
            className="menu-toggle"
            ref={toggle}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        <nav
          id="mobile-nav"
          className="mobile-nav"
          hidden={!open}
          onClick={() => setOpen(false)}
          aria-label="Mobile navigation"
        >
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#book">Book a ride</a>
        </nav>
      </header>
    </>
  );
}
function Booking({ pickup, setPickup, trip, setTrip, url, setUrl }) {
  const [today, setToday] = useState();
  useEffect(() => setToday(kigaliNow().date), []);
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const now = kigaliNow();
    const { date: day, time } = form.elements;
    day.min = now.date;
    if (!form.reportValidity()) return;
    if (day.value === now.date && time.value < now.time) {
      time.setCustomValidity(
        "Choose a pickup time that is not in the past (Kigali time).",
      );
      time.reportValidity();
      time.setCustomValidity("");
      return;
    }
    const f = new FormData(form);
    const date = new Date(f.get("date") + "T12:00:00Z");
    const formattedDate = new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Africa/Kigali",
    }).format(date);
    const message = [
      "Hello Pascal! I would like to request a ride.",
      "",
      "Pickup: " + f.get("pickup").trim(),
      "Destination: " + f.get("destination").trim(),
      "Date: " + formattedDate,
      "Time: " + f.get("time") + " (Kigali time)",
      "Passengers: " + f.get("passengers"),
      "Trip type: " + f.get("trip"),
      "",
      "Please confirm your availability and the price. Thank you!",
    ].join("\n");
    const url = whatsapp + "?text=" + encodeURIComponent(message);

    setUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <section
      className="booking-section container"
      id="book"
      aria-labelledby="booking-heading"
    >
      <div className="booking-card">
        <div className="booking-header">
          <div>
            <p className="overline">PLAN YOUR JOURNEY</p>
            <h2 id="booking-heading">Where are you going?</h2>
            <p>
              Tell me about your trip and send your request directly on
              WhatsApp.
            </p>
          </div>
          <div className="booking-note">
            <span className="simple-dot"></span> 7 seats · Up to 6 passengers
          </div>
        </div>
        <form id="booking-form" onSubmit={submit} onChange={() => setUrl("")}>
          <div className="form-grid">
            <label htmlFor="pickup">
              Pickup location
              <input
                id="pickup"
                name="pickup"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                type="text"
                pattern=".*\S.*"
                placeholder="e.g. Kigali International Airport"
                required
                maxLength="180"
                autoComplete="off"
              />
            </label>
            <label htmlFor="destination">
              Destination
              <input
                id="destination"
                name="destination"
                type="text"
                pattern=".*\S.*"
                placeholder="e.g. Rubavu (Gisenyi)"
                required
                maxLength="180"
                autoComplete="off"
              />
            </label>
            <label htmlFor="date">
              Travel date
              <input id="date" name="date" type="date" min={today} required />
            </label>
            <label htmlFor="time">
              Pickup time <small>(CAT)</small>
              <input id="time" name="time" type="time" required />
            </label>
            <label htmlFor="passengers">
              Passengers
              <select id="passengers" name="passengers">
                <option>1 passenger</option>
                <option>2 passengers</option>
                <option>3 passengers</option>
                <option>4 passengers</option>
                <option>5 passengers</option>
                <option>6 passengers</option>
              </select>
            </label>
            <label htmlFor="trip">
              Trip type
              <select
                id="trip"
                name="trip"
                value={trip}
                onChange={(e) => setTrip(e.target.value)}
              >
                <option>One way</option>
                <option>Round trip</option>
                <option>Full-day / custom trip</option>
              </select>
            </label>
          </div>
          <div className="form-bottom">
            <p>
              Pascal will confirm availability, the price and your travel
              arrangements.
            </p>
            <button
              className="button button-green"
              type="submit"
              disabled={!today}
            >
              <span aria-hidden="true" className="wa-icon">
                ☎
              </span>{" "}
              Request on WhatsApp
            </button>
          </div>
          <div
            className="booking-feedback"
            id="booking-feedback"
            role="status"
            hidden={!url}
          >
            {url && (
              <>
                Your request is ready. Send it in WhatsApp to confirm details
                with Pascal. Your ride is not confirmed yet.{" "}
                <a href={url} target="_blank" rel="noopener noreferrer">
                  Open WhatsApp again.
                </a>
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div
        className="hero-image"
        role="img"
        aria-label="Illustration of Pascal’s black minivan on a road through Rwanda's green hills"
      ></div>
      <div className="hero-shade"></div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="location-pin" aria-hidden="true"></span> KIGALI,
            RWANDA
          </div>
          <h1>
            Kigali to Rubavu
            <br />
            <em>(Gisenyi)</em> by taxi
          </h1>
          <p>
            I'm KALISA Pascal, your private taxi driver for trips between Kigali
            and Rubavu (Gisenyi). I also offer city rides, airport transfers and
            trips across Rwanda.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#book">
              Book your ride
            </a>
            <a
              className="button button-ghost"
              href={
                whatsapp +
                "?text=Hello%20Pascal%2C%20I%27d%20like%20to%20ask%20about%20a%20ride."
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="wa-icon" aria-hidden="true">
                ☎
              </span>{" "}
              WhatsApp me
            </a>
          </div>
        </div>
        <div className="hero-caption">
          <span className="caption-line"></span> Across the land of a thousand
          hills
        </div>
      </div>
    </section>
  );
}
function Services({ chooseService }) {
  return (
    <section
      className="section services-section container"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="section-heading">
        <div>
          <p className="overline">MY SERVICES</p>
          <h2 id="services-heading">Taxi rides in Kigali and beyond.</h2>
        </div>
        <p>
          Tell me where to pick you up and where you’re going. I’ll confirm the
          fare and pickup time with you on WhatsApp.
        </p>
      </div>
      <div className="service-grid">
        <article className="service-card taxi-service">
          <div className="service-symbol" aria-hidden="true">
            <svg
              width="30"
              height="30"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d="M12 9V5h8v4M5 16l3-7h16l3 7M5 16h22l2 3v6H3v-6zM6 25v2h3v-2m14 0v2h3v-2M7 20h3m12 0h3" />
            </svg>
          </div>
          <h3>Taxi service</h3>
          <p>
            Book a taxi for work, shopping or appointments anywhere in Rwanda.
          </p>
          <a href="#book" onClick={() => chooseService("One way")}>
            Book a taxi
          </a>
        </article>
        <article className="service-card">
          <div className="service-symbol plane-icon" aria-hidden="true">
            ✈
          </div>
          <h3>Airport transfers</h3>
          <p>
            Arrange a pickup or drop-off at Kigali International Airport before
            you travel.
          </p>
          <a href="#book" onClick={() => chooseService("airport")}>
            Book an airport ride
          </a>
        </article>
        <article className="service-card">
          <div className="service-symbol hills-icon" aria-hidden="true">
            <span></span>
            <span></span>
          </div>
          <h3>Kigali to Gisenyi by taxi</h3>
          <p>
            Book a private ride from Kigali to Rubavu (Gisenyi), Musanze, Huye,
            Akagera or another destination in Rwanda.
          </p>
          <a href="#book" onClick={() => chooseService("One way")}>
            Book a longer trip
          </a>
        </article>
        <article className="service-card">
          <div className="service-symbol calendar-icon" aria-hidden="true">
            <span></span>{" "}
          </div>
          <h3>Day trips &amp; events</h3>
          <p>
            Plan transport for business meetings, family gatherings or a full
            day out.
          </p>
          <a
            href="#book"
            onClick={() => chooseService("Full-day / custom trip")}
          >
            Plan a custom trip
          </a>
        </article>
      </div>
    </section>
  );
}
function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-grid">
        <figure className="vehicle">
          <img
            src="/assets/pascal-car.jpg"
            alt="Pascal’s black seven-seat minivan parked under a covered entrance"
            width="1268"
            height="1678"
            loading="lazy"
          />
          <figcaption>
            My seven-seater has room for six passengers and me.
          </figcaption>
        </figure>
        <div className="about-copy">
          <p className="overline">MEET YOUR DRIVER</p>
          <h2>
            A personal way
            <br />
            to travel Rwanda.
          </h2>
          <p>
            Hi, I'm Pascal. Whether you're visiting Rwanda, commuting across
            Kigali, or planning a trip to another part of the country, you can
            arrange your journey with me directly.
          </p>
          <div className="about-items">
            <div>
              <span aria-hidden="true">✓</span>
              <p>
                <strong>Direct communication</strong>Talk to me personally,
                without a booking intermediary.
              </p>
            </div>
            <div>
              <span aria-hidden="true">✓</span>
              <p>
                <strong>Flexible journeys</strong>Share your route, schedule and
                specific travel needs.
              </p>
            </div>
            <div>
              <span aria-hidden="true">✓</span>
              <p>
                <strong>Nationwide travel</strong>Request trips to destinations
                anywhere in Rwanda.
              </p>
            </div>
          </div>
          <a className="text-link" href="#contact">
            Get in touch with me <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
function Steps() {
  return (
    <section className="section container how-section">
      <div className="section-heading centered">
        <p className="overline">HOW IT WORKS</p>
        <h2>Ready to ride in three steps.</h2>
      </div>
      <div className="steps">
        <div>
          <span className="step-icon">1</span>
          <h3>Tell me your plans</h3>
          <p>
            Enter your pickup, destination, and travel date in the booking form.
          </p>
        </div>
        <div>
          <span className="step-icon">2</span>
          <h3>Confirm on WhatsApp</h3>
          <p>
            Send the request and discuss availability, pickup details and price
            with me.
          </p>
        </div>
        <div>
          <span className="step-icon">3</span>
          <h3>Enjoy your journey</h3>
          <p>
            Once we agree on the arrangements, meet me at your confirmed pickup
            point.
          </p>
        </div>
      </div>
    </section>
  );
}
function Contact() {
  const subject = encodeURIComponent("Ride enquiry in Rwanda");
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container contact-grid">
        <div>
          <p className="overline light">LET'S GO</p>
          <h2 id="contact-heading">Your next ride starts here.</h2>
          <p>
            Have a question about a ride, prices or a custom trip? Get in touch
            with Pascal.
          </p>
          <a
            className="button button-gold"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="wa-icon" aria-hidden="true">
              ☎
            </span>{" "}
            Chat on WhatsApp
          </a>
        </div>
        <div className="contact-list">
          {[phone, altPhone].filter(Boolean).map((number) => (
            <a key={number} className="contact-item" href={"tel:+" + number}>
              <span className="contact-symbol" aria-hidden="true">
                ☎
              </span>
              <span>
                <small>
                  {number === phone ? "CALL PASCAL" : "ALTERNATE PHONE"}
                </small>
                <strong>{formatPhone(number)}</strong>
              </span>
            </a>
          ))}
          {email && (
            <div className="email-contact">
              <a
                className="contact-item"
                href={`mailto:${email}?subject=${subject}`}
              >
                <span className="contact-symbol" aria-hidden="true">
                  ✉
                </span>
                <span>
                  <small>EMAIL PASCAL</small>
                  <strong>{email}</strong>
                </span>
              </a>
              <a
                className="gmail-link"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Gmail ↗
              </a>
            </div>
          )}
          <a
            className="contact-item"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-symbol" aria-hidden="true">
              ◉
            </span>
            <span>
              <small>WHATSAPP</small>
              <strong>{formatPhone(phone)}</strong>
            </span>
          </a>
          <a
            className="contact-item"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-symbol instagram-icon" aria-hidden="true">
              <i></i>
            </span>
            <span>
              <small>INSTAGRAM</small>
              <strong>@{instagram}</strong>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#">
            <span className="brand-mark" aria-hidden="true">
              KP
            </span>
            <span>
              <strong>KALISA Pascal</strong>
              <small>YOUR DRIVER IN RWANDA</small>
            </span>
          </a>
          <p>
            © <span id="year">{new Date().getFullYear()}</span> KALISA Pascal.
            All rights reserved.
          </p>
          <a
            className="footer-link"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
      </footer>
      <a
        className="floating-whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pascal on WhatsApp"
      >
        <span className="wa-icon" aria-hidden="true">
          ☎
        </span>
      </a>
    </>
  );
}

export default function App() {
  const [pickup, setPickup] = useState("");
  const [trip, setTrip] = useState("One way");
  const [url, setUrl] = useState("");
  function chooseService(service) {
    setUrl("");
    if (service === "airport") {
      if (!pickup.trim()) setPickup("Kigali International Airport");
      setTrip("One way");
    } else setTrip(service);
  }
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Booking {...{ pickup, setPickup, trip, setTrip, url, setUrl }} />
        <Services chooseService={chooseService} />
        <About />
        <Steps />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
