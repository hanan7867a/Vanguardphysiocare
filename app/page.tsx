import Image from "next/image";
import MobileNav from "./mobile-nav";
import ThemeToggle from "./theme-toggle";
import { siteUrl } from "./site";

const phoneDisplay = "03478090382";
const phoneInternational = "923478090382";
const phoneHref = `tel:+${phoneInternational}`;
const email = "arslanjaved361@gmail.com";
const whatsappMessage = encodeURIComponent(
  "Hello Dr. Ahsan Ul Haq, I would like to enquire about a home physiotherapy appointment in Lahore."
);
const whatsappUrl = `https://wa.me/${phoneInternational}?text=${whatsappMessage}`;
const photo = "/images/dr-ahsan-ul-haq.jpg";

const navLinks = [
  { href: "#services", label: "Treatments" },
  { href: "#therapy-plan", label: "Therapy Plan" },
  { href: "#home-visits", label: "Areas & Fee" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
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

// Services grouped into recovery programs so patients can find their condition quickly
const programs = [
  {
    id: "pain-relief",
    title: "Pain Relief & Mobility",
    short: "Pain Relief",
    icon: "pulse" as const,
    intro:
      "Physiotherapy for back, neck, shoulder and nerve-related pain, planned around your movement and everyday function.",
    image: "/images/therapy/pain-relief.svg",
    alt: "Illustration of the spine with the lower back highlighted, representing back pain, neck pain and sciatica physiotherapy",
    services: ["01", "02", "03", "07", "08"]
  },
  {
    id: "neuro-rehabilitation",
    title: "Neurological Rehabilitation",
    short: "Neuro Rehab",
    icon: "network" as const,
    intro:
      "Rehabilitation for stroke and cerebral palsy, focused on mobility, balance, coordination and daily function.",
    image: "/images/therapy/neuro-rehabilitation.svg",
    alt: "Illustration of a head with a glowing neural network, representing stroke and cerebral palsy rehabilitation",
    services: ["05", "04"]
  },
  {
    id: "post-surgery-recovery",
    title: "Post-Surgery & ACL Recovery",
    short: "Post-Surgery",
    icon: "shield" as const,
    intro:
      "Progressive recovery after surgery or ligament injury, guided by your recovery stage and the surgeon's precautions.",
    image: "/images/therapy/post-surgery-recovery.svg",
    alt: "Illustration of a knee joint with the ACL highlighted, representing post-operative and ACL rehabilitation",
    services: ["06", "09"]
  }
];

const bookingSteps = [
  { title: "Send your details", text: "Call or WhatsApp with your area, the patient's needs and a preferred time." },
  { title: "Confirm availability", text: "Visit timing is confirmed according to scheduling and location." },
  { title: "Therapy at home", text: "Your home visit is arranged once availability is confirmed." }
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

const steps = [
  { title: "Understand your needs", text: "Discuss your condition, concerns and goals." },
  { title: "Assess and plan", text: "Consider movement, function and relevant medical guidance." },
  { title: "Work towards your goals", text: "Use appropriate rehabilitation activities and review progress." }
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

// Structured data so search engines understand the business, services, areas and FAQs
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Physiotherapy",
      "@id": `${siteUrl}/#practice`,
      name: "Dr. Ahsan Ul Haq — Home Physiotherapy",
      description:
        "Home physiotherapy and rehabilitation in selected areas of Lahore by Dr. Ahsan Ul Haq, Doctor of Physical Therapy (DPT).",
      url: siteUrl,
      image: `${siteUrl}${photo}`,
      telephone: `+${phoneInternational}`,
      email,
      priceRange: "Rs. 3,000 per session",
      currenciesAccepted: "PKR",
      makesOffer: {
        "@type": "Offer",
        name: "Home physiotherapy session",
        price: "3000",
        priceCurrency: "PKR",
        areaServed: "Lahore"
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Treatments & recovery programs",
        itemListElement: programs.map((program) => ({
          "@type": "OfferCatalog",
          name: program.title,
          description: program.intro,
          itemListElement: program.services.map((number) => ({
            "@type": "Offer",
            itemOffered: { "@type": "MedicalTherapy", name: services.find((s) => s.number === number)!.title }
          }))
        }))
      },
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressRegion: "Punjab", addressCountry: "PK" },
      areaServed: areas.map((area) => ({ "@type": "Place", name: `${area}, Lahore` })),
      knowsLanguage: ["ur", "en", "phr"],
      availableService: services.map((service) => ({
        "@type": "MedicalTherapy",
        name: service.title,
        description: service.description
      })),
      employee: {
        "@type": "Person",
        name: "Dr. Ahsan Ul Haq",
        jobTitle: "Doctor of Physical Therapy (DPT)",
        alumniOf: { "@type": "CollegeOrUniversity", name: "University of Lahore" }
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    }
  ]
};

const iconPaths = {
  plus: ["M12 5v14", "M5 12h14"],
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  chat: ["M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z"],
  phone: [
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"
  ],
  award: ["M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M8.2 13.9 7 22l5-3 5 3-1.2-8.1"],
  home: ["M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  pin: ["M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z", "M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  tag: ["M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z", "M7 7h.01"],
  mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M22 6l-10 7L2 6"],
  globe: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M2 12h20", "M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"],
  check: ["M20 6 9 17l-5-5"],
  pulse: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  network: [
    "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "M8.6 13.5l6.8 4",
    "M15.4 6.5l-6.8 4"
  ],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "M12 8v6", "M9 11h6"]
};

const lightVariant = (src: string) => src.replace(/\.svg$/, "-light.svg");

function Icon({ name, className = "icon" }: { name: keyof typeof iconPaths; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

function WhatsAppLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="Dr. Ahsan Ul Haq — home physiotherapy, back to top">
            <span className="brand-mark"><Icon name="plus" /></span>
            <span className="brand-copy">
              <strong>Dr. Ahsan Ul Haq</strong>
              <small>Home Physiotherapy</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>

          <div className="header-theme"><ThemeToggle /></div>

          <WhatsAppLink className="button button-primary button-small header-cta">
            <Icon name="chat" /> Book on WhatsApp
          </WhatsAppLink>

          <MobileNav links={navLinks} />
        </div>
      </header>

      <main>
        {/* 1. Hero: who, what, where + how to book */}
        <section className="hero" id="home">
          <div className="hero-media">
            <Image
              src={photo}
              alt="Dr. Ahsan Ul Haq, Doctor of Physical Therapy, providing home physiotherapy in Lahore"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 56vw"
              className="hero-image"
            />
          </div>
          <div className="hero-glow" aria-hidden="true" />

          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Physiotherapist in Lahore · Home Visits</p>
              <h1>
                Professional physiotherapy <span className="accent">at your home in Lahore.</span>
              </h1>
              <p className="hero-intro">
                Personalized physiotherapy and rehabilitation support from
                Dr. Ahsan Ul Haq, Doctor of Physical Therapy, in the comfort
                of your home.
              </p>
              <div className="hero-price">
                <div className="hero-price-main">
                  <span className="icon-badge"><Icon name="tag" /></span>
                  <span>
                    <small>Home session fee</small>
                    <strong>Rs. 3,000 <span>/ session</span></strong>
                  </span>
                </div>
                <p className="hero-price-note"><Icon name="pin" /> Home visits in selected areas of Lahore</p>
              </div>
            </div>

            <ul className="hero-cards">
              <li className="hero-card">
                <span className="icon-badge"><Icon name="award" /></span>
                <span><strong>DPT Qualified</strong><small>University of Lahore</small></span>
              </li>
              <li className="hero-card">
                <span className="icon-badge"><Icon name="home" /></span>
                <span><strong>Care at Home</strong><small>No travel needed</small></span>
              </li>
              <li className="hero-card">
                <span className="icon-badge"><Icon name="check" /></span>
                <span><strong>Personal Plan</strong><small>Planned around your needs</small></span>
              </li>
            </ul>
          </div>
        </section>

        {/* 2. Key facts a patient checks first */}
        <section className="info-strip" aria-label="Contact, coverage and availability">
          <div className="container info-grid">
            <a className="info-item" href={phoneHref}>
              <span className="icon-badge"><Icon name="phone" /></span>
              <span><small>Call or WhatsApp</small><strong>{phoneDisplay}</strong></span>
            </a>
            <a className="info-item" href="#home-visits">
              <span className="icon-badge"><Icon name="pin" /></span>
              <span><small>Home visits</small><strong>Lahore</strong></span>
            </a>
            <div className="info-item">
              <span className="icon-badge"><Icon name="clock" /></span>
              <span><small>Appointments</small><strong>7 days a week</strong></span>
            </div>
            <div className="info-item">
              <span className="icon-badge"><Icon name="globe" /></span>
              <span><small>Languages</small><strong>Urdu · English · Pahari</strong></span>
            </div>
          </div>
        </section>

        {/* 3. Treatments, grouped into recovery programs */}
        <section className="section" id="services">
          <div className="container">
            <div className="section-head center">
              <p className="eyebrow">Treatments &amp; recovery programs</p>
              <h2>Physiotherapy services in Lahore for your <span className="accent">recovery goals.</span></h2>
              <p>
                Explore the conditions and rehabilitation needs you can
                discuss with Dr. Ahsan Ul Haq. Treatment suitability and
                planning are considered individually.
              </p>
            </div>

            <nav className="program-nav" aria-label="Jump to a recovery program">
              {programs.map((program) => (
                <a key={program.id} href={`#${program.id}`}>
                  <Icon name={program.icon} />
                  <span className="pn-full">{program.title}</span>
                  <span className="pn-short" aria-hidden="true">{program.short}</span>
                </a>
              ))}
            </nav>

            <div className="programs">
              {programs.map((program, index) => (
                <article className="program" id={program.id} key={program.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- lightweight SVG illustration */}
                  <img className="program-bg show-dark" src={program.image} alt={program.alt} width={800} height={560} loading="lazy" decoding="async" />
                  {/* eslint-disable-next-line @next/next/no-img-element -- lightweight SVG illustration */}
                  <img className="program-bg show-light" src={lightVariant(program.image)} alt={program.alt} width={800} height={560} loading="lazy" decoding="async" />
                  <div className="program-body">
                    <span className="program-badge">Program 0{index + 1}</span>
                    <h3>{program.title}</h3>
                    <p className="program-intro">{program.intro}</p>
                    <ul className="condition-chips" aria-label={`Conditions in ${program.title}`}>
                      {program.services.map((number) => (
                        <li key={number}>{services.find((s) => s.number === number)!.title}</li>
                      ))}
                    </ul>
                    <details className="program-details">
                      <summary>View treatment details <span aria-hidden="true">+</span></summary>
                      <ul>
                        {program.services.map((number) => {
                          const service = services.find((s) => s.number === number)!;
                          return <li key={number}><strong>{service.title}:</strong> {service.description}</li>;
                        })}
                      </ul>
                    </details>
                    <WhatsAppLink className="button button-primary button-small program-cta">
                      Ask about this program <Icon name="arrow" />
                    </WhatsAppLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Therapy plan */}
        <section className="section section-alt" id="therapy-plan">
          <div className="container plan-grid">
            <div className="plan-media">
              {/* eslint-disable-next-line @next/next/no-img-element -- lightweight SVG illustration */}
              {["/images/therapy/therapy-plan.svg", "/images/therapy/therapy-plan-light.svg"].map((src, i) => (
                <img
                  key={src}
                  className={i === 0 ? "show-dark" : "show-light"}
                  src={src}
                  alt="Illustration of a personalised physiotherapy plan with a checklist and a rising progress chart"
                  width={800}
                  height={560}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
            <div>
              <div className="section-head">
                <p className="eyebrow">Your therapy plan</p>
                <h2>Care that starts with <span className="accent">understanding you.</span></h2>
                <p>
                  Each person&apos;s condition, daily routine and rehabilitation
                  goals are different. Physiotherapy planning should reflect
                  those individual needs.
                </p>
              </div>
              <ol className="steps">
                {steps.map((step, index) => (
                  <li className="step" key={step.title}>
                    <span className="step-num">0{index + 1}</span>
                    <span><h3>{step.title}</h3><p>{step.text}</p></span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 4. Areas + fee */}
        <section className="section" id="home-visits">
          <div className="container visits-grid">
            <div className="visits-copy">
              <p className="eyebrow">Home physiotherapy across Lahore</p>
              <h2>Physiotherapy, closer to <span className="accent">home.</span></h2>
              <p>
                Home visits may be helpful for people who find travel
                difficult, including some elderly, post-operative and
                mobility-limited patients. Contact us to check whether your
                address can be covered.
              </p>

              <div className="fee-card">
                <div>
                  <p className="fee-label">Session fee</p>
                  <h3>Know the fee <span className="accent">before you book.</span></h3>
                  <p className="fee-sub">Home physiotherapy session fee</p>
                </div>
                <div className="fee-price">
                  <strong>Rs. 3,000</strong>
                  <span>per session</span>
                </div>
              </div>
            </div>

            <div className="areas-panel">
              <h3><span className="icon-badge"><Icon name="pin" /></span><span>Areas currently listed<small>Lahore, Pakistan</small></span></h3>
              <ul className="areas-list">
                {areas.map((area) => <li key={area}><Icon name="check" />{area}</li>)}
              </ul>
              <p className="areas-note">Please confirm availability for your exact location before booking.</p>
              <WhatsAppLink className="button button-primary button-block">
                Check area availability <Icon name="arrow" />
              </WhatsAppLink>
            </div>
          </div>
        </section>

        {/* 5. About the physiotherapist */}
        <section className="section section-alt" id="about">
          <div className="container about-grid">
            <div className="about-photo">
              <Image
                src={photo}
                alt="Portrait of Dr. Ahsan Ul Haq, physiotherapist in Lahore"
                fill
                sizes="(max-width: 760px) 90vw, 460px"
                className="about-image"
              />
              <p className="about-photo-tag"><span className="dot" />Your home physiotherapy contact in Lahore</p>
            </div>
            <div className="about-copy">
              <p className="eyebrow">Your physiotherapist</p>
              <h2>Meet Dr. Ahsan <span className="accent">Ul Haq.</span></h2>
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
              <ul className="chips">
                <li>DPT · University of Lahore</li>
                <li>Urdu · English · Pahari</li>
              </ul>
              <a className="text-link" href={`mailto:${email}`}>
                Email Dr. Ahsan <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="section" id="faq">
          <div className="container faq-grid">
            <div className="section-head">
              <p className="eyebrow">Good to know</p>
              <h2>Frequently asked <span className="accent">questions.</span></h2>
              <p>Have another question? Get in touch directly.</p>
              <WhatsAppLink className="text-link">Ask on WhatsApp <Icon name="arrow" /></WhatsAppLink>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary><h3>{faq.question}</h3><span className="faq-toggle" aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Contact */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-card">
              <p className="eyebrow">Let&apos;s talk about your needs</p>
              <h2>Ready to discuss a <span className="accent">home visit?</span></h2>
              <p className="contact-lead">
                Contact Dr. Ahsan Ul Haq to discuss the patient&apos;s needs,
                location and a suitable appointment time.
              </p>
              <ol className="book-steps" aria-label="How to book a home visit">
                {bookingSteps.map((step, index) => (
                  <li key={step.title}>
                    <span className="book-num">{index + 1}</span>
                    <strong>{step.title}</strong>
                    <small>{step.text}</small>
                  </li>
                ))}
              </ol>
              <div className="hero-actions">
                <WhatsAppLink className="button button-primary">
                  <Icon name="chat" /> Start a WhatsApp chat
                </WhatsAppLink>
                <a className="button button-ghost" href={phoneHref}><Icon name="phone" /> Call {phoneDisplay}</a>
              </div>
              <ul className="contact-details">
                <li><Icon name="mail" /><a href={`mailto:${email}`}>{email}</a></li>
                <li><Icon name="pin" />Lahore, Pakistan</li>
                <li><Icon name="clock" />7 days a week, by appointment</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand" href="#home">
              <span className="brand-mark"><Icon name="plus" /></span>
              <span className="brand-copy">
                <strong>Dr. Ahsan Ul Haq</strong>
                <small>Home Physiotherapy</small>
              </span>
            </a>
            <p>Home physiotherapy and rehabilitation enquiries in selected areas of Lahore, Pakistan.</p>
          </div>
          <nav className="footer-column footer-explore" aria-label="Footer">
            <p className="footer-title">Explore</p>
            {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <div className="footer-column">
            <p className="footer-title">Contact</p>
            <a href={phoneHref}>{phoneDisplay}</a>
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
        <a className="button button-ghost" href={phoneHref}><Icon name="phone" /> Call</a>
        <WhatsAppLink className="button button-primary"><Icon name="chat" /> Book on WhatsApp</WhatsAppLink>
      </div>

      <WhatsAppLink className="floating-whatsapp">
        <Icon name="chat" /> WhatsApp
      </WhatsAppLink>
    </>
  );
}
