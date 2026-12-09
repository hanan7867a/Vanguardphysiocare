import Link from "next/link";
import { pageMetadata, practiceRef } from "../lib/seo";
import { areas, areaPath } from "../lib/areas";
import { absoluteUrl, email, phoneDisplay, phoneHref, phoneInternational } from "../site";
import { ContactCta, ContentLayout, PageHero } from "../components/page-parts";
import { Icon, JsonLd, WhatsAppLink } from "../components/ui";

const path = "/contact/";

export const metadata = pageMetadata({
  title: "Contact & Book a Home Visit, Lahore",
  description:
    "Book home physiotherapy in Lahore: call or WhatsApp 03478090382, or email. Home visits in nine Lahore areas, 7 days a week by appointment.",
  path
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: absoluteUrl(path),
          about: practiceRef,
          mainEntity: {
            "@type": "ContactPoint",
            telephone: `+${phoneInternational}`,
            email,
            contactType: "appointments",
            areaServed: "Lahore",
            availableLanguage: ["Urdu", "English", "Pahari"]
          }
        }}
      />
      <PageHero
        trail={[{ name: "Contact", path }]}
        eyebrow="Book a home visit"
        title="Contact Dr. Ahsan Ul Haq"
        intro="Call, WhatsApp or email to arrange home physiotherapy in Lahore. Enquiries are accepted seven days a week, and visit times are confirmed by availability."
      />

      <ContentLayout>
        <section>
          <h2>Ways to get in touch</h2>
          <ul className="service-links">
            <li>
              <WhatsAppLink>
                <Icon name="chat" />
                <span><strong>WhatsApp: {phoneDisplay}</strong><small>The quickest way. You can send a location pin and reports.</small></span>
              </WhatsAppLink>
            </li>
            <li>
              <a href={phoneHref}>
                <Icon name="phone" />
                <span><strong>Call: {phoneDisplay}</strong><small>International format: +{phoneInternational}</small></span>
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`}>
                <Icon name="mail" />
                <span><strong>Email</strong><small>{email}</small></span>
              </a>
            </li>
          </ul>
          {/* TODO(owner): add usual reply times / call hours if you want to publish them. */}
        </section>

        <section>
          <h2>What to include in your message</h2>
          <p>A few details help the visit get arranged faster:</p>
          <ul>
            <li>Your area in Lahore, or a location pin</li>
            <li>Who the patient is (age, and whether they can walk independently)</li>
            <li>The problem, for example back pain, a recent operation or stroke rehabilitation, and when it started</li>
            <li>Any recent reports, discharge papers or your surgeon&apos;s instructions</li>
            <li>Two or three appointment times that suit you</li>
          </ul>
        </section>

        <section>
          <h2>What happens after you get in touch</h2>
          <p>
            Once your message or call is received, the details are reviewed to check that home
            physiotherapy is suitable and that your address can be covered. You may be asked a
            couple of short follow-up questions about the condition. A visit time is then
            confirmed according to scheduling and location, and you will know the fee in advance.
          </p>
          <h3>Booking for a family member</h3>
          <p>
            Many enquiries come from sons, daughters or other relatives arranging care for a parent
            or child. That is completely fine. Please share the patient&apos;s details and, if possible,
            be at home for the first visit so you can hear the plan and learn how to help between
            sessions.
          </p>
          <h3>Sending reports and photos</h3>
          <p>
            On WhatsApp you can send photos of reports, X-rays, MRI results or discharge papers
            before the visit. This helps the first session focus on treatment. You are welcome to
            write or speak in Urdu, English or Pahari, whichever is easiest for you.
          </p>
        </section>

        <section>
          <h2>A home-visit service</h2>
          <p>
            All appointments take place at the patient&apos;s home, so there is no clinic
            to visit. Home visits are currently offered in these areas of Lahore:
          </p>
          <ul className="area-links">
            {areas.map((area) => (
              <li key={area.slug}><Link href={areaPath(area.slug)}><Icon name="pin" />{area.name}</Link></li>
            ))}
          </ul>
          <p>
            If you live nearby but outside these areas, please still ask: availability is
            confirmed for each address.
          </p>
        </section>

        <section>
          <h2>Before you book</h2>
          <p>
            The session fee is Rs. 3,000; see <Link href="/fees/">what a session includes</Link>. You
            may also find your answer in the <Link href="/faq/">frequently asked questions</Link>.
          </p>
          <p>
            Physiotherapy is not an emergency service. For chest pain, sudden weakness or
            numbness, difficulty speaking, a serious fall or any medical emergency, contact
            emergency services or go to the nearest hospital straight away.
          </p>
        </section>
      </ContentLayout>

      <ContactCta />
    </>
  );
}
