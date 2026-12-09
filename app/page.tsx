import Image from "next/image";
import Link from "next/link";
import { email, phoneDisplay, phoneHref, phoneInternational, photo, sessionFee, siteName, siteUrl } from "./site";
import { coreFaqs } from "./lib/content";
import { services, servicePath } from "./lib/services";
import { areas, areaPath } from "./lib/areas";
import { doctorSchema, pageMetadata, personId, practiceId, practiceTypes } from "./lib/seo";
import { Icon, JsonLd, lightVariant, WhatsAppLink } from "./components/ui";
import { ContactCta } from "./components/page-parts";
import HashForward from "./components/hash-forward";

export const metadata = pageMetadata({
  title: "Home Physiotherapist in Lahore",
  description:
    "Home physiotherapist in Lahore: Dr. Ahsan Ul Haq (DPT) treats back pain, stroke, post-surgery and ACL rehab at your home. Rs. 3,000. Book on WhatsApp.",
  path: "/"
});

// The homepage shows three of the five FAQs; the full list lives on /faq/.
const homeFaqs = [coreFaqs[0], coreFaqs[1], coreFaqs[4]];

// Structured data for the practice. Other pages refer to it by @id. Service-area business: no street address,
// only the city. No openingHours (none published) and no sameAs (no social profiles yet); add them here when they exist.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": practiceTypes,
  "@id": practiceId,
  name: siteName,
  description:
    "Home physiotherapy and rehabilitation in selected areas of Lahore by Dr. Ahsan Ul Haq, Doctor of Physical Therapy (DPT).",
  url: `${siteUrl}/`,
  image: `${siteUrl}${photo}`,
  logo: `${siteUrl}/icon.svg`,
  telephone: `+${phoneInternational}`,
  email,
  priceRange: "Rs. 3,000 per session",
  currenciesAccepted: "PKR",
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressRegion: "Punjab", addressCountry: "PK" },
  areaServed: [
    { "@type": "City", name: "Lahore", url: `${siteUrl}/areas/` },
    ...areas.map((area) => ({
      "@type": "Place",
      name: `${area.name}, Lahore`,
      url: `${siteUrl}${areaPath(area.slug)}`,
      containedInPlace: { "@type": "City", name: "Lahore" }
    }))
  ],
  knowsLanguage: ["Urdu", "English", "Pahari"],
  makesOffer: {
    "@type": "Offer",
    name: "Home physiotherapy session",
    price: "3000",
    priceCurrency: "PKR",
    areaServed: { "@type": "City", name: "Lahore" }
  },
  availableService: services.flatMap((service) =>
    service.conditions.map((condition) => ({
      "@type": "MedicalTherapy",
      name: condition.name,
      description: condition.summary,
      url: `${siteUrl}${servicePath(service.slug)}`
    }))
  ),
  employee: { "@id": personId }
};

/** Dr. Ahsan Ul Haq. Only facts shown on the homepage and /about/. */
const personLd = {
  "@context": "https://schema.org",
  ...doctorSchema,
  worksFor: { "@id": practiceId }
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={personLd} />
      <HashForward />

      {/* 1. Hero: who, what, where */}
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
              of your home. <Link className="inline-link" href="/home-physiotherapy-lahore/">How home visits work</Link>.
            </p>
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
          <Link className="info-item" href="/areas/">
            <span className="icon-badge"><Icon name="pin" /></span>
            <span><small>Home visits</small><strong>Lahore</strong></span>
          </Link>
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

      {/* 3. Treatments: each program links to its own page. The ids keep old #anchors working. */}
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

          <nav className="program-nav" aria-label="Treatment pages">
            {services.map((service) => (
              <Link key={service.slug} href={servicePath(service.slug)}>
                <Icon name={service.icon} />
                <span className="pn-full">{service.name}</span>
                <span className="pn-short" aria-hidden="true">{service.short}</span>
              </Link>
            ))}
          </nav>

          <div className="programs">
            {services.map((service, index) => (
              <article className="program" id={service.legacyAnchor} key={service.slug}>
                {/* eslint-disable-next-line @next/next/no-img-element -- lightweight SVG illustration */}
                <img className="program-bg show-dark" src={service.image} alt={service.alt} width={800} height={560} loading="lazy" decoding="async" />
                {/* eslint-disable-next-line @next/next/no-img-element -- lightweight SVG illustration */}
                <img className="program-bg show-light" src={lightVariant(service.image)} alt={service.alt} width={800} height={560} loading="lazy" decoding="async" />
                <div className="program-body">
                  <span className="program-badge">Program 0{index + 1}</span>
                  <h3>{service.name}</h3>
                  <p className="program-intro">{service.cardText}</p>
                  <ul className="condition-chips" aria-label={`Conditions in ${service.name}`}>
                    {service.conditions.map((condition) => <li key={condition.name}>{condition.name}</li>)}
                  </ul>
                  <Link className="button button-primary button-small program-cta" href={servicePath(service.slug)}>
                    View {service.short.toLowerCase()} treatment <Icon name="arrow" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Session fee */}
      <section className="section section-fee" id="fee" aria-label="Session fee">
        <div className="container">
          <div className="fee-card">
            <div>
              <p className="fee-label">Session fee</p>
              <h3>Know the fee <span className="accent">before you book.</span></h3>
              <p className="fee-sub">
                Home physiotherapy session fee · <Link className="inline-link" href="/fees/">What&apos;s included and how booking works</Link>
              </p>
            </div>
            <div className="fee-price">
              <strong>{sessionFee}</strong>
              <span>per session</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Areas: each one links to its own page */}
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
            <Link className="text-link" href="/home-physiotherapy-lahore/">
              Read about home physiotherapy in Lahore <Icon name="arrow" />
            </Link>
          </div>

          <div className="areas-panel">
            <h3><span className="icon-badge"><Icon name="pin" /></span><span>Areas currently listed<small>Lahore, Pakistan</small></span></h3>
            <ul className="areas-list">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link href={areaPath(area.slug)}><Icon name="check" />{area.name}</Link>
                </li>
              ))}
            </ul>
            <p className="areas-note">Please confirm availability for your exact location before booking.</p>
            <WhatsAppLink className="button button-primary button-block">
              Check area availability <Icon name="arrow" />
            </WhatsAppLink>
          </div>
        </div>
      </section>

      {/* 6. About, short version */}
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
              paediatric rehabilitation, including rotations at Sir Ganga
              Ram Hospital and University of Lahore Teaching Hospital.
            </p>
            <ul className="chips">
              <li>DPT · University of Lahore</li>
              <li>Urdu · English · Pahari</li>
            </ul>
            <Link className="text-link" href="/about/">
              More about Dr. Ahsan <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQ, short version */}
      <section className="section" id="faq">
        <div className="container faq-grid">
          <div className="section-head">
            <p className="eyebrow">Good to know</p>
            <h2>Frequently asked <span className="accent">questions.</span></h2>
            <p>Have another question? Get in touch directly.</p>
            <Link className="text-link" href="/faq/">See all questions <Icon name="arrow" /></Link>
          </div>
          <div className="faq-list">
            {homeFaqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary><h3>{faq.question}</h3><span className="faq-toggle" aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact */}
      <ContactCta id="contact" />
    </>
  );
}
