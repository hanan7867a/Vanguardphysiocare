import Link from "next/link";
import { pageMetadata, practiceRef } from "../lib/seo";
import { therapySteps } from "../lib/content";
import { services, servicePath } from "../lib/services";
import { areas, areaPath } from "../lib/areas";
import { absoluteUrl, sessionFee } from "../site";
import { ContactCta, ContentLayout, LinkCards, PageHero } from "../components/page-parts";
import { Icon, JsonLd } from "../components/ui";

const path = "/home-physiotherapy-lahore/";

export const metadata = pageMetadata({
  title: "Home Physiotherapy Visits in Lahore",
  description:
    "How home physiotherapy works in Lahore: a DPT physiotherapist visits Model Town, Johar Town, Gulberg and more. Rs. 3,000/session. Book on WhatsApp.",
  path
});

export default function HomePhysiotherapyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Home physiotherapy in Lahore",
          serviceType: "Home physiotherapy",
          url: absoluteUrl(path),
          provider: practiceRef,
          areaServed: areas.map((area) => ({ "@type": "Place", name: `${area.name}, Lahore` })),
          offers: { "@type": "Offer", price: "3000", priceCurrency: "PKR" }
        }}
      />
      <PageHero
        trail={[{ name: "Home Physiotherapy in Lahore", path }]}
        eyebrow="Home visits · Lahore"
        title="Home physiotherapy in Lahore"
        intro="Physiotherapy and rehabilitation in your own home, from Dr. Ahsan Ul Haq, Doctor of Physical Therapy. No travel, no waiting room: just treatment planned around you."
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
          <h2>What is home physiotherapy?</h2>
          <p>
            Home physiotherapy means a qualified physiotherapist comes to your home
            to assess and treat you, instead of you travelling to a clinic or hospital.
            The care is the same kind of assessment-led, exercise-based treatment you
            would expect anywhere. The difference is where it happens, and that can make
            a real difference to how well treatment fits your life.
          </p>
          <p>
            In Lahore, a trip to a clinic can mean an hour or more in traffic, finding
            parking and waiting your turn. For someone in pain, recovering from surgery
            or living with a neurological condition, that journey can be the hardest
            part of the day. Treatment at home removes it.
          </p>
        </section>

        <section>
          <h2>Who home visits can help</h2>
          <p>Home physiotherapy may be especially useful for:</p>
          <ul>
            <li>Older adults who find travelling tiring or unsafe</li>
            <li>People in the first weeks after an operation, still using crutches or a frame</li>
            <li>Patients recovering from a stroke, and the families caring for them</li>
            <li>Children with cerebral palsy, who are often more relaxed in their own home</li>
            <li>Anyone whose back, neck or leg pain makes sitting in a car or on a bike difficult</li>
            <li>Busy households that struggle to fit clinic appointments around work and school</li>
          </ul>
        </section>

        <section>
          <h2>Conditions treated at home</h2>
          <p>Treatments are grouped into three recovery programs. Each has its own page with more detail:</p>
          <h3><Link href={servicePath(services[0].slug)}>Pain relief &amp; mobility</Link></h3>
          <p>Back and lower back pain, neck pain, frozen shoulder, sciatica and piriformis syndrome.</p>
          <h3><Link href={servicePath(services[1].slug)}>Neurological rehabilitation</Link></h3>
          <p>Stroke rehabilitation and cerebral palsy rehabilitation, focused on mobility, balance and daily function.</p>
          <h3><Link href={servicePath(services[2].slug)}>Post-surgery &amp; ACL recovery</Link></h3>
          <p>Post-operative rehabilitation and ACL rehabilitation, always following your surgeon&apos;s guidance.</p>
        </section>

        <section id="therapy-plan">
          <h2>How your therapy plan works</h2>
          <p>
            Each person&apos;s condition, daily routine and goals are different, so every
            plan starts with listening. The process follows three simple steps:
          </p>
          <ol className="steps">
            {therapySteps.map((step, index) => (
              <li className="step" key={step.title}>
                <span className="step-num">0{index + 1}</span>
                <span><h3>{step.title}</h3><p>{step.text}</p></span>
              </li>
            ))}
          </ol>
          <p>
            Progress is reviewed at each visit and the plan is adjusted as you improve.
            Between visits you will usually have a short set of exercises to practise on your own
            or with a family member&apos;s help.
          </p>
        </section>

        <section>
          <h2>Why choose Dr. Ahsan Ul Haq</h2>
          <p>
            Dr. Ahsan Ul Haq is a Doctor of Physical Therapy (DPT) graduate of the University
            of Lahore, with clinical exposure in musculoskeletal, neurological and paediatric
            rehabilitation. His training included rotations at Sir Ganga Ram Hospital,
            University of Lahore Teaching Hospital, Sehat Medical Complex and KLP Social
            Security Hospital. Sessions can be held in Urdu, English or Pahari.{" "}
            <Link href="/about/">Read his full profile</Link>.
          </p>
        </section>

        <section>
          <h2>Areas covered in Lahore</h2>
          <p>Home visits are currently offered in these areas. Each page explains the coverage in more detail:</p>
          <ul className="area-links">
            {areas.map((area) => (
              <li key={area.slug}><Link href={areaPath(area.slug)}><Icon name="pin" />{area.name}</Link></li>
            ))}
          </ul>
          <p>Live nearby but outside these areas? Please ask: availability is confirmed for each address.</p>
        </section>

        <section>
          <h2>Fee and preparing for your first visit</h2>
          <p>
            The session fee is <strong>{sessionFee}</strong> per home visit. The{" "}
            <Link href="/fees/">fees page</Link> explains what a session includes and how booking works.
          </p>
          <p>
            Before the first visit, keep any medical reports, X-rays, MRI reports,
            prescriptions or discharge papers nearby. Wear loose, comfortable clothes,
            and if possible choose a room with a firm chair and a little floor space.
            For children and older patients, it helps if a family member is present. Have more
            questions? See the <Link href="/faq/">FAQ</Link> or <Link href="/contact/">get in touch</Link>.
          </p>
        </section>
      </ContentLayout>

      <ContactCta />
    </>
  );
}
