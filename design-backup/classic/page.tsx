import Image from "next/image";
import MobileNav from "./mobile-nav";

const phoneDisplay = "03478090382";
const phoneInternational = "923478090382";
const email = "arslanjaved361@gmail.com";
const whatsappMessage = encodeURIComponent(
  "Hello Dr. Ahsan Ul Haq, I would like to enquire about a home physiotherapy appointment in Lahore."
);
const whatsappUrl = `https://wa.me/${phoneInternational}?text=${whatsappMessage}`;

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#home-visits", label: "Home Visits" },
  { href: "#contact", label: "Contact" }
];

const services = [
  {
    number: "01",
    title: "Back & Lower Back Pain",
    description:
      "Individualized physiotherapy to address discomfort, movement limitations and everyday function."
  },
  {
    number: "02",
    title: "Neck Pain",
    description:
      "Assessment-led care and suitable exercises to support neck mobility and comfortable movement."
  },
  {
    number: "03",
    title: "Frozen Shoulder",
    description:
      "A tailored rehabilitation approach to work on shoulder movement and functional use of the arm."
  },
  {
    number: "04",
    title: "Cerebral Palsy Rehabilitation",
    description:
      "Goal-focused support for mobility, balance, coordination and functional activities."
  },
  {
    number: "05",
    title: "Stroke Rehabilitation",
    description:
      "Rehabilitation activities focused on movement, balance, mobility and daily function."
  },
  {
    number: "06",
    title: "Post-Operative Rehabilitation",
    description:
      "Progressive rehabilitation guided by the procedure, recovery stage and surgeon's precautions."
  },
  {
    number: "07",
    title: "Sciatica",
    description:
      "Assessment and individualized movement guidance for symptoms associated with sciatica."
  },
  {
    number: "08",
    title: "Piriformis Syndrome",
    description:
      "Appropriate mobility, exercise and activity guidance based on the patient's presentation."
  },
  {
    number: "09",
    title: "ACL Rehabilitation",
    description:
      "Progressive range-of-motion, strengthening and functional rehabilitation activities."
  }
];

const areas = [
  "Model Town",
  "Johar Town",
  "Township",
  "Canal View",
  "Westwood",
  "Iqbal Town",
  "Ali Town",
  "Thokar Niaz Baig",
  "Gulberg"
];

const faqs = [
  {
    question: "Do you provide physiotherapy at home in Lahore?",
    answer:
      "Home physiotherapy is available in selected areas of Lahore. Contact us to confirm availability for your address."
  },
  {
    question: "What is the session fee?",
    answer: "The listed physiotherapy session fee is Rs. 3,000."
  },
  {
    question: "Are appointments available every day?",
    answer:
      "Enquiries and appointment requests are accepted seven days a week. Visit timing is confirmed according to scheduling and location availability."
  },
  {
    question: "Which conditions can I enquire about?",
    answer:
      "You can enquire about back and neck pain, frozen shoulder, cerebral palsy, stroke rehabilitation, post-operative rehabilitation, sciatica, piriformis syndrome and ACL rehabilitation. Suitability is considered individually."
  },
  {
    question: "How do I arrange a home visit?",
    answer:
      "Call or message on WhatsApp with your area, the patient's needs and a preferred appointment time. The visit can be arranged after availability is confirmed."
  }
];

function WhatsAppLink({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Contact Dr. Ahsan Ul Haq on WhatsApp"
    >
      {children}
    </a>
  );
}

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="Dr. Ahsan Ul Haq home">
            <span className="brand-mark" aria-hidden="true">+</span>
            <span className="brand-copy">
              <strong>Dr. Ahsan Ul Haq</strong>
              <small>HOME PHYSIOTHERAPY</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>

          <WhatsAppLink className="button button-small button-primary header-cta">
            <span aria-hidden="true">◉</span> WhatsApp
          </WhatsAppLink>

          <MobileNav links={navLinks} />
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> HOME PHYSIOTHERAPY · LAHORE</p>
              <h1>Professional physiotherapy, <em>at your home.</em></h1>
              <p className="hero-intro">
                Personalized physiotherapy and rehabilitation support from
                Dr. Ahsan Ul Haq, Doctor of Physical Therapy, in the comfort
                of your home.
              </p>
              <div className="hero-actions">
                <WhatsAppLink className="button button-primary">
                  Book on WhatsApp <span aria-hidden="true">↗</span>
                </WhatsAppLink>
                <a className="button button-secondary" href={`tel:+${phoneInternational}`}>
                  <span aria-hidden="true">✆</span> Call {phoneDisplay}
                </a>
              </div>
              <div className="hero-trust">
                <span className="trust-icon" aria-hidden="true">✓</span>
                <span>Home visits in selected areas of Lahore</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait-frame">
                <Image
                  src="/images/dr-ahsan-ul-haq.jpg"
                  alt="Dr. Ahsan Ul Haq, physiotherapist, wearing navy blue medical scrubs"
                  fill
                  priority
                  sizes="(max-width: 760px) min(90vw, 400px), 405px"
                  className="portrait-image"
                />
              </div>
              <div className="portrait-caption">
                <span className="caption-dot" />
                <span><strong>Dr. Ahsan Ul Haq</strong><small>Doctor of Physical Therapy (DPT)</small></span>
              </div>
              <div className="hero-note">
                <span className="note-icon" aria-hidden="true">＋</span>
                <span><strong>Care at home</strong><small>Planned around your needs</small></span>
              </div>
              <div className="hero-shape" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="quick-facts" aria-label="Service information">
          <div className="container facts-grid">
            <div className="fact">
              <span className="fact-icon" aria-hidden="true">₨</span>
              <span><strong>Rs. 3,000</strong><small>Per session</small></span>
            </div>
            <div className="fact">
              <span className="fact-icon" aria-hidden="true">◷</span>
              <span><strong>7 days a week</strong><small>Appointment enquiries</small></span>
            </div>
            <div className="fact">
              <span className="fact-icon" aria-hidden="true">⌖</span>
              <span><strong>Lahore</strong><small>Selected home-visit areas</small></span>
            </div>
            <div className="fact">
              <span className="fact-icon" aria-hidden="true">☎</span>
              <span><strong>{phoneDisplay}</strong><small>Call or WhatsApp</small></span>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">HOW WE CAN HELP</p>
              <h2>Physiotherapy services for your <em>recovery goals.</em></h2>
              <p>
                Explore the conditions and rehabilitation needs you can
                discuss with Dr. Ahsan Ul Haq. Treatment suitability and
                planning are considered individually.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-symbol" aria-hidden="true">↗</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <WhatsAppLink className="text-link">
                    Ask about this service <span aria-hidden="true">→</span>
                  </WhatsAppLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="approach-section">
          <div className="container approach-grid">
            <div>
              <p className="eyebrow eyebrow-light">A PATIENT-CENTRED APPROACH</p>
              <h2>Care that starts with <em>understanding you.</em></h2>
              <p>
                Each person's condition, daily routine and rehabilitation
                goals are different. Physiotherapy planning should reflect
                those individual needs.
              </p>
            </div>
            <div className="approach-list">
              <div><span>01</span><p><strong>Understand your needs</strong><small>Discuss your condition, concerns and goals.</small></p></div>
              <div><span>02</span><p><strong>Assess and plan</strong><small>Consider movement, function and relevant medical guidance.</small></p></div>
              <div><span>03</span><p><strong>Work towards your goals</strong><small>Use appropriate rehabilitation activities and review progress.</small></p></div>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-photo-wrap">
              <div className="about-photo">
                <Image
                  src="/images/dr-ahsan-ul-haq.jpg"
                  alt="Portrait of Dr. Ahsan Ul Haq"
                  fill
                  sizes="(max-width: 760px) min(90vw, 430px), 460px"
                  className="portrait-image"
                />
              </div>
              <div className="about-photo-tag">Your home physiotherapy contact in Lahore</div>
            </div>
            <div className="about-copy">
              <p className="eyebrow">YOUR PHYSIOTHERAPIST</p>
              <h2>Meet Dr. Ahsan <em>Ul Haq.</em></h2>
              <p className="about-lead">Doctor of Physical Therapy (DPT) · University of Lahore</p>
              <p>
                Dr. Ahsan Ul Haq is a Doctor of Physical Therapy graduate
                with clinical exposure in musculoskeletal, neurological and
                paediatric rehabilitation. His training includes clinical
                rotations at Sir Ganga Ram Hospital, University of Lahore
                Teaching Hospital, Sehat Medical Complex and KLP Social
                Security Hospital.
              </p>
              <p>
                He is currently working as a House Officer at UOL Noor
                Hospital. His clinical interests include patient assessment,
                therapeutic exercise, mobility training, gait and balance
                rehabilitation, and individualized treatment planning.
              </p>
              <div className="credential-chips">
                <span>DPT · University of Lahore</span>
                <span>Urdu · English · Pahari</span>
              </div>
              <a className="text-link" href={`mailto:${email}`}>
                Email Dr. Ahsan <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section home-visits-section" id="home-visits">
          <div className="container home-visits-grid">
            <div>
              <p className="eyebrow">HOME VISITS IN LAHORE</p>
              <h2>Physiotherapy, closer to <em>home.</em></h2>
              <p>
                Home visits may be helpful for people who find travel
                difficult, including some elderly, post-operative and
                mobility-limited patients. Contact us to check whether your
                address can be covered.
              </p>
              <WhatsAppLink className="button button-primary">
                Check area availability <span aria-hidden="true">↗</span>
              </WhatsAppLink>
            </div>
            <div className="areas-panel">
              <div className="areas-panel-heading">
                <span className="areas-pin" aria-hidden="true">⌖</span>
                <span><strong>Areas currently listed</strong><small>Lahore, Pakistan</small></span>
              </div>
              <div className="areas-list">
                {areas.map((area) => <span key={area}>{area}</span>)}
              </div>
              <p className="areas-note">Please confirm availability for your exact location before booking.</p>
            </div>
          </div>
        </section>

        <section className="fee-section">
          <div className="container fee-inner">
            <div>
              <p className="eyebrow eyebrow-light">SESSION FEE</p>
              <h2>Know the fee <em>before you book.</em></h2>
              <p>Home physiotherapy session fee</p>
            </div>
            <div className="fee-price">
              <strong>Rs. 3,000</strong>
              <span>per session</span>
              <WhatsAppLink className="button button-light">Enquire about a visit ↗</WhatsAppLink>
            </div>
          </div>
        </section>

        <section className="section faq-section">
          <div className="container faq-grid">
            <div className="section-heading faq-heading">
              <p className="eyebrow">GOOD TO KNOW</p>
              <h2>Frequently asked <em>questions.</em></h2>
              <p>Have another question? Get in touch directly.</p>
              <WhatsAppLink className="text-link">Ask on WhatsApp <span aria-hidden="true">→</span></WhatsAppLink>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-cta" id="contact">
          <div className="container contact-cta-inner">
            <p className="eyebrow eyebrow-light">LET'S TALK ABOUT YOUR NEEDS</p>
            <h2>Ready to discuss a <em>home visit?</em></h2>
            <p>
              Contact Dr. Ahsan Ul Haq to discuss the patient's needs,
              location and a suitable appointment time.
            </p>
            <div className="hero-actions">
              <WhatsAppLink className="button button-light">Start a WhatsApp chat ↗</WhatsAppLink>
              <a className="button button-outline-light" href={`tel:+${phoneInternational}`}>Call {phoneDisplay}</a>
            </div>
            <div className="contact-details">
              <a href={`mailto:${email}`}>{email}</a>
              <span aria-hidden="true">·</span>
              <span>Lahore, Pakistan</span>
              <span aria-hidden="true">·</span>
              <span>7 days a week, by appointment</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#home">
              <span className="brand-mark" aria-hidden="true">+</span>
              <span className="brand-copy">
                <strong>Dr. Ahsan Ul Haq</strong>
                <small>HOME PHYSIOTHERAPY</small>
              </span>
            </a>
            <p>Home physiotherapy and rehabilitation enquiries in selected areas of Lahore, Pakistan.</p>
          </div>
          <div className="footer-column">
            <strong>Explore</strong>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#home-visits">Home visits</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-column">
            <strong>Contact</strong>
            <a href={`tel:+${phoneInternational}`}>{phoneDisplay}</a>
            <a href={`mailto:${email}`}>{email}</a>
            <WhatsAppLink>WhatsApp</WhatsAppLink>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Dr. Ahsan Ul Haq. All rights reserved.</span>
          <span>Home Physiotherapy · Lahore, Pakistan</span>
        </div>
      </footer>

      <div className="mobile-bar">
        <a className="button button-secondary" href={`tel:+${phoneInternational}`}>
          <span aria-hidden="true">✆</span> Call
        </a>
        <WhatsAppLink className="button button-whatsapp">Book on WhatsApp</WhatsAppLink>
      </div>

      <WhatsAppLink className="floating-whatsapp">
        <span aria-hidden="true">◉</span><span className="floating-label">WhatsApp</span>
      </WhatsAppLink>
    </>
  );
}
