import Link from "next/link";
import { services, servicePath } from "../lib/services";
import { pageMetadata } from "../lib/seo";
import { ContactCta, ContentLayout, LinkCards, PageHero } from "../components/page-parts";
import { Icon } from "../components/ui";

const path = "/services/";

export const metadata = pageMetadata({
  title: "Physiotherapy Treatments at Home",
  description:
    "Physiotherapy treatments at home in Lahore: pain relief, stroke and cerebral palsy rehab, post-surgery and ACL recovery. Rs. 3,000. Book on WhatsApp.",
  path
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Treatments", path }]}
        eyebrow="Treatments & recovery programs"
        title="Physiotherapy treatments at home in Lahore"
        intro="Nine conditions, grouped into three recovery programs. Pick the one closest to your needs to see how home treatment works and what to expect."
      />

      <ContentLayout
        aside={
          <LinkCards
            title="Plan your visit"
            links={[
              { href: "/fees/", title: "Fees", text: "Rs. 3,000 per home session", icon: "tag" },
              { href: "/areas/", title: "Areas covered", text: "Nine areas of Lahore", icon: "pin" },
              { href: "/faq/", title: "FAQ", text: "Common questions answered", icon: "check" }
            ]}
          />
        }
      >
        <section>
          <h2>Choose a recovery program</h2>
          <p>
            Every treatment starts with an assessment in your home. Dr. Ahsan Ul Haq
            discusses your condition, concerns and goals, looks at how you move, and then
            plans rehabilitation that suits you. Suitability is always considered
            individually, and advice from your doctor or surgeon comes first.
          </p>
        </section>

        {services.map((service) => (
          <section key={service.slug}>
            <h2><Link href={servicePath(service.slug)}>{service.name}</Link></h2>
            <p>{service.intro}</p>
            <ul>
              {service.conditions.map((condition) => (
                <li key={condition.name}><strong>{condition.name}:</strong> {condition.summary}</li>
              ))}
            </ul>
            <p>
              <Link className="text-link" href={servicePath(service.slug)}>
                Read about {service.name.toLowerCase()} <Icon name="arrow" />
              </Link>
            </p>
          </section>
        ))}

        <section>
          <h2>What every program has in common</h2>
          <p>
            Whatever the condition, treatment follows the same principles: an assessment before
            anything else, goals agreed with you, exercises and advice that fit your own home, and
            a review of progress at each visit. The fee is the same <Link href="/fees/">Rs. 3,000 per
            session</Link> for every program, in every <Link href="/areas/">listed area</Link>.
          </p>
        </section>

        <section>
          <h2>Not sure which one fits?</h2>
          <p>
            That is normal. Many problems overlap: a stroke can bring shoulder pain, and
            surgery can follow years of back trouble. Send a short WhatsApp message describing
            the problem, and you will be told whether a home visit is suitable. You can also
            read about <Link href="/home-physiotherapy-lahore/">how home physiotherapy in Lahore works</Link>.
          </p>
        </section>
      </ContentLayout>

      <ContactCta />
    </>
  );
}
