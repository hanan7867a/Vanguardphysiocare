import { notFound } from "next/navigation";
import { getService, servicePath, services } from "../../lib/services";
import { areas, areaPath } from "../../lib/areas";
import { pageMetadata, practiceRef } from "../../lib/seo";
import { absoluteUrl } from "../../site";
import { ContactCta, ContentLayout, LinkCards, PageHero } from "../../components/page-parts";
import { JsonLd, lightVariant, Sections } from "../../components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) return {};
  return pageMetadata({ title: service.title, description: service.description, path: servicePath(service.slug) });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const path = servicePath(service.slug);
  const related = service.relatedAreas.map((slug) => areas.find((area) => area.slug === slug)!);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.h1,
          serviceType: service.name,
          description: service.description,
          url: absoluteUrl(path),
          provider: practiceRef,
          areaServed: { "@type": "City", name: "Lahore" },
          audience: { "@type": "MedicalAudience", audienceType: "Patient" },
          offers: { "@type": "Offer", price: "3000", priceCurrency: "PKR", description: "Home physiotherapy session" },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: service.name,
            itemListElement: service.conditions.map((condition) => ({
              "@type": "Offer",
              itemOffered: { "@type": "MedicalTherapy", name: condition.name, description: condition.summary }
            }))
          }
        }}
      />
      <PageHero
        trail={[{ name: "Treatments", path: "/services/" }, { name: service.name, path }]}
        eyebrow={service.eyebrow}
        title={service.h1}
        intro={service.intro}
      />

      <ContentLayout
        aside={
          <>
            <LinkCards
              title="Popular areas for this treatment"
              links={related.map((area) => ({ href: areaPath(area.slug), title: `Home physiotherapy in ${area.name}`, icon: "pin" }))}
            />
            <LinkCards
              title="Other treatments"
              links={others.map((s) => ({ href: servicePath(s.slug), title: s.name, icon: s.icon }))}
            />
          </>
        }
      >
        <figure className="prose-figure">
          {/* eslint-disable-next-line @next/next/no-img-element -- lightweight SVG illustration */}
          <img className="show-dark" src={service.image} alt={service.alt} width={800} height={560} loading="lazy" decoding="async" />
          {/* eslint-disable-next-line @next/next/no-img-element -- lightweight SVG illustration */}
          <img className="show-light" src={lightVariant(service.image)} alt={service.alt} width={800} height={560} loading="lazy" decoding="async" />
        </figure>
        <Sections sections={service.sections} />
      </ContentLayout>

      <ContactCta />
    </>
  );
}
