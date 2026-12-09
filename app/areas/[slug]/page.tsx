import Link from "next/link";
import { notFound } from "next/navigation";
import { areas, areaPath, type Area } from "../../lib/areas";
import { services, servicePath } from "../../lib/services";
import { pageMetadata, practiceRef } from "../../lib/seo";
import { absoluteUrl, sessionFee } from "../../site";
import { ContactCta, ContentLayout, LinkCards, PageHero } from "../../components/page-parts";
import { Icon, JsonLd, Sections } from "../../components/ui";

export const dynamicParams = false;

// URL segment is "home-physiotherapy-<area>-lahore"
const segment = (area: Area) => `home-physiotherapy-${area.slug}-lahore`;
const findArea = (param: string) => areas.find((area) => segment(area) === param);

export function generateStaticParams() {
  return areas.map((area) => ({ slug: segment(area) }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const area = findArea(params.slug);
  if (!area) return {};
  return pageMetadata({ title: area.title, description: area.description, path: areaPath(area.slug) });
}

export default function AreaPage({ params }: { params: { slug: string } }) {
  const area = findArea(params.slug);
  if (!area) notFound();

  const path = areaPath(area.slug);
  const featured = area.services.map((slug) => services.find((s) => s.slug === slug)!);
  const nearby = area.nearby.map((slug) => areas.find((a) => a.slug === slug)!);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: area.h1,
          serviceType: "Home physiotherapy",
          url: absoluteUrl(path),
          provider: practiceRef,
          areaServed: { "@type": "Place", name: `${area.name}, Lahore` },
          offers: { "@type": "Offer", price: "3000", priceCurrency: "PKR" }
        }}
      />
      <PageHero
        trail={[{ name: "Areas", path: "/areas/" }, { name: area.name, path }]}
        eyebrow={`${area.name} · Lahore`}
        title={area.h1}
        intro={area.intro}
      />

      <ContentLayout
        aside={
          <LinkCards
            title="Nearby areas"
            links={nearby.map((a) => ({ href: areaPath(a.slug), title: a.name, icon: "pin" }))}
          />
        }
      >
        <Sections sections={area.sections} />

        <section>
          <h2>Treatments available in {area.name}</h2>
          <ul className="service-links">
            {featured.map((service) => (
              <li key={service.slug}>
                <Link href={servicePath(service.slug)}>
                  <Icon name={service.icon} />
                  <span><strong>{service.name}</strong><small>{service.conditions.map((c) => c.name).join(" · ")}</small></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Fee and booking in {area.name}</h2>
          <p>
            A home session in {area.name} is <strong>{sessionFee}</strong>, the same as in every listed area.
            Send a WhatsApp message or call with your exact location in {area.name}, the patient&apos;s
            needs and a preferred time. Availability is confirmed before the visit.
            See the <Link href="/fees/">fees page</Link> for details, or the <Link href="/contact/">contact page</Link> for
            every way to get in touch.
          </p>
        </section>
      </ContentLayout>

      <ContactCta />
    </>
  );
}
