import Link from "next/link";
import { bookingSteps } from "../lib/content";
import { absoluteUrl, email, phoneDisplay, phoneHref, sessionFee } from "../site";
import { Icon, JsonLd, WhatsAppLink, type IconName } from "./ui";

export type Crumb = { name: string; path: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. The last crumb is the current page. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {items.map((item, i) => (
            <li key={item.path}>
              {i === items.length - 1
                ? <span aria-current="page">{item.name}</span>
                : <Link href={item.path}>{item.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: absoluteUrl(item.path)
          }))
        }}
      />
    </>
  );
}

export function PageHero({
  trail,
  eyebrow,
  title,
  intro
}: {
  trail: Crumb[];
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="page-hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <Breadcrumbs trail={trail} />
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-intro">{intro}</p>
        <div className="hero-actions">
          <WhatsAppLink className="button button-primary"><Icon name="chat" /> Book on WhatsApp</WhatsAppLink>
          <a className="button button-ghost" href={phoneHref}><Icon name="phone" /> Call {phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}

/** Two-column layout for long-form pages: article on the left, booking card on the right. */
export function ContentLayout({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="section">
      <div className="container content-grid">
        <article className="prose">{children}</article>
        <aside className="content-aside">
          <BookingCard />
          {aside}
        </aside>
      </div>
    </div>
  );
}

export function BookingCard() {
  return (
    <div className="aside-card">
      <p className="fee-label">Home session fee</p>
      <p className="aside-price"><strong>{sessionFee}</strong> <span>per session</span></p>
      <p className="aside-note">Home visits in selected areas of Lahore. Timing confirmed by availability.</p>
      <WhatsAppLink className="button button-primary button-block"><Icon name="chat" /> Book on WhatsApp</WhatsAppLink>
      <a className="button button-ghost button-block" href={phoneHref}><Icon name="phone" /> Call {phoneDisplay}</a>
      <Link className="text-link" href="/fees/">What the fee covers <Icon name="arrow" /></Link>
    </div>
  );
}

export type LinkCard = { href: string; title: string; text?: string; icon?: IconName };

export function LinkCards({ title, links }: { title: string; links: LinkCard[] }) {
  return (
    <div className="link-block">
      <p className="footer-title">{title}</p>
      <ul className="link-cards">
        {links.map((link) => (
          <li key={link.href}>
            <Link className="link-card" href={link.href}>
              {link.icon && <span className="icon-badge"><Icon name={link.icon} /></span>}
              <span>
                <strong>{link.title}</strong>
                {link.text && <small>{link.text}</small>}
              </span>
              <Icon name="arrow" className="icon link-card-arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The closing "Ready to discuss a home visit?" card, shared by every page. */
export function ContactCta({ id }: { id?: string }) {
  return (
    <section className="section contact-section" id={id}>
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
            <li><Icon name="pin" /><Link href="/areas/">Home visits in Lahore</Link></li>
            <li><Icon name="clock" />7 days a week, by appointment</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
