import Link from "next/link";
import MobileNav, { DesktopNav } from "../mobile-nav";
import ThemeToggle from "../theme-toggle";
import { navLinks } from "../lib/content";
import { services, servicePath } from "../lib/services";
import { areas, areaPath } from "../lib/areas";
import { email, phoneDisplay, phoneHref, siteName } from "../site";
import { Icon, WhatsAppLink } from "./ui";

function Brand() {
  return (
    <>
      <span className="brand-mark"><Icon name="plus" /></span>
      <span className="brand-copy">
        <strong>Dr. Ahsan Ul Haq</strong>
        <small>Home Physiotherapy</small>
      </span>
    </>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Dr. Ahsan Ul Haq — home physiotherapy, homepage">
          <Brand />
        </Link>
        <DesktopNav links={navLinks} />
        <div className="header-theme"><ThemeToggle /></div>
        <WhatsAppLink className="button button-primary button-small header-cta">
          <Icon name="chat" /> Book on WhatsApp
        </WhatsAppLink>
        <MobileNav links={navLinks} />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand" href="/"><Brand /></Link>
          <p>{siteName}: home physiotherapy and rehabilitation in selected areas of Lahore, Pakistan, by Dr. Ahsan Ul Haq (DPT).</p>
        </div>
        <nav className="footer-column" aria-label="Treatments">
          <p className="footer-title">Treatments</p>
          <Link href="/home-physiotherapy-lahore/">Home physiotherapy</Link>
          {services.map((service) => (
            <Link key={service.slug} href={servicePath(service.slug)}>{service.name}</Link>
          ))}
        </nav>
        <nav className="footer-column footer-areas" aria-label="Areas">
          <p className="footer-title">Areas</p>
          {areas.map((area) => (
            <Link key={area.slug} href={areaPath(area.slug)}>{area.name}</Link>
          ))}
        </nav>
        <nav className="footer-column" aria-label="Practice">
          <p className="footer-title">Practice</p>
          <Link href="/about/">About Dr. Ahsan</Link>
          <Link href="/fees/">Fees</Link>
          <Link href="/faq/">FAQ</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
        <div className="footer-column">
          <p className="footer-title">Contact</p>
          <a href={phoneHref}>{phoneDisplay}</a>
          <WhatsAppLink>WhatsApp</WhatsAppLink>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {siteName} · Dr. Ahsan Ul Haq. All rights reserved.</span>
        <span>Home Physiotherapy · Lahore, Pakistan</span>
      </div>
    </footer>
  );
}

/** Call + WhatsApp, always reachable: bottom bar on phones, floating button on desktop. */
export function StickyCtas() {
  return (
    <>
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
