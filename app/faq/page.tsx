import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import { coreFaqs, moreFaqs } from "../lib/content";
import { services, servicePath } from "../lib/services";
import { ContactCta, ContentLayout, LinkCards, PageHero } from "../components/page-parts";
import { JsonLd } from "../components/ui";
import type { Faq } from "../lib/types";

const path = "/faq/";

export const metadata = pageMetadata({
  title: "Home Physiotherapy FAQ, Lahore",
  description:
    "Home physiotherapy FAQ for Lahore: session fee, areas covered, booking, first-visit preparation and conditions treated. Still unsure? Ask on WhatsApp.",
  path
});

const groups: { heading: string; faqs: Faq[] }[] = [
  { heading: "Booking and fees", faqs: [coreFaqs[0], coreFaqs[1], coreFaqs[2], coreFaqs[4]] },
  { heading: "Treatment", faqs: [coreFaqs[3], moreFaqs[0], moreFaqs[4], moreFaqs[5]] },
  { heading: "Practical questions", faqs: [moreFaqs[1], moreFaqs[2], moreFaqs[3]] }
];

export default function FaqPage() {
  const all = groups.flatMap((group) => group.faqs);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: all.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer }
          }))
        }}
      />
      <PageHero
        trail={[{ name: "FAQ", path }]}
        eyebrow="Good to know"
        title="Home physiotherapy FAQ"
        intro="Answers to the questions patients and families ask most often about home physiotherapy in Lahore: fees, areas, booking and what to expect."
      />

      <ContentLayout
        aside={
          <LinkCards
            title="Treatments"
            links={services.map((service) => ({ href: servicePath(service.slug), title: service.name, icon: service.icon }))}
          />
        }
      >
        {groups.map((group) => (
          <section key={group.heading}>
            <h2>{group.heading}</h2>
            <div className="faq-list">
              {group.faqs.map((faq) => (
                <details className="faq-item" key={faq.question} open>
                  <summary><h3>{faq.question}</h3><span className="faq-toggle" aria-hidden="true">+</span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section>
          <h2>Still have a question?</h2>
          <p>
            Send a WhatsApp message or call, and you will get a direct answer. You can also read
            about <Link href="/home-physiotherapy-lahore/">how home physiotherapy works</Link>, check
            the <Link href="/fees/">fees</Link>, see the <Link href="/areas/">areas covered</Link>, or
            visit the <Link href="/contact/">contact page</Link>.
          </p>
        </section>
      </ContentLayout>

      <ContactCta />
    </>
  );
}
