import Link from "next/link";
import { areas, areaPath } from "../lib/areas";
import { pageMetadata } from "../lib/seo";
import { services, servicePath } from "../lib/services";
import { ContactCta, ContentLayout, LinkCards, PageHero } from "../components/page-parts";
import { Icon } from "../components/ui";

const path = "/areas/";

export const metadata = pageMetadata({
  title: "Home Physiotherapy Areas in Lahore",
  description:
    "Home physiotherapy in 9 Lahore areas: Model Town, Johar Town, Township, Canal View, Westwood, Iqbal Town, Gulberg and more. Book on WhatsApp.",
  path
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Areas", path }]}
        eyebrow="Home visits across Lahore"
        title="Areas covered for home physiotherapy in Lahore"
        intro="Dr. Ahsan Ul Haq currently visits homes in nine areas of Lahore. Choose your area to see what is covered there and which treatments are available."
      />

      <ContentLayout
        aside={
          <LinkCards
            title="Treatments"
            links={services.map((service) => ({ href: servicePath(service.slug), title: service.name, icon: service.icon }))}
          />
        }
      >
        <section>
          <h2>Choose your area</h2>
          <ul className="service-links">
            {areas.map((area) => (
              <li key={area.slug}>
                <Link href={areaPath(area.slug)}>
                  <Icon name="pin" />
                  <span><strong>Home physiotherapy in {area.name}</strong><small>{area.intro}</small></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Why home visits are limited to these areas</h2>
          <p>
            Lahore is a big city, and travel time between appointments adds up quickly. Focusing on
            a set of listed areas helps keep appointments regular, which matters for treatments
            like stroke or post-surgery rehabilitation that need steady, repeated sessions over
            several weeks.
          </p>
        </section>

        <section>
          <h2>Outside these areas?</h2>
          <p>
            The list above shows the areas currently covered. If you live nearby but not in one
            of them, please still ask. Availability is confirmed for each address, based on
            scheduling and location. The fastest way is a WhatsApp message with your location
            pin and a preferred time.
          </p>
          <p>
            The fee is the same in every listed area. See the <Link href="/fees/">fees page</Link>,
            or read about <Link href="/home-physiotherapy-lahore/">how home physiotherapy works</Link>.
          </p>
        </section>
      </ContentLayout>

      <ContactCta />
    </>
  );
}
