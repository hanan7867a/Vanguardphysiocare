import Image from "next/image";
import Link from "next/link";
import { doctorSchema, pageMetadata, practiceRef } from "../lib/seo";
import { services, servicePath } from "../lib/services";
import { photo, photoSize } from "../site";
import { ContactCta, ContentLayout, LinkCards, PageHero } from "../components/page-parts";
import { JsonLd } from "../components/ui";

const path = "/about/";

export const metadata = pageMetadata({
  title: "Dr. Ahsan Ul Haq, DPT Physiotherapist",
  description:
    "Dr. Ahsan Ul Haq, Doctor of Physical Therapy (University of Lahore), gives home physiotherapy in Lahore in Urdu, English and Pahari. Book on WhatsApp.",
  path
});

/*
 * TODO(owner): facts not on the site yet. Add them here once confirmed:
 *  - year of DPT graduation
 *  - professional registration / membership (body and number), if any
 *  - any additional certifications or courses
 */

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...doctorSchema,
          worksFor: practiceRef
        }}
      />
      <PageHero
        trail={[{ name: "About", path }]}
        eyebrow="Your physiotherapist"
        title="About Dr. Ahsan Ul Haq, DPT"
        intro="Doctor of Physical Therapy from the University of Lahore, providing home physiotherapy and rehabilitation in selected areas of Lahore."
      />

      <ContentLayout
        aside={
          <LinkCards
            title="Treatments"
            links={services.map((service) => ({ href: servicePath(service.slug), title: service.name, icon: service.icon }))}
          />
        }
      >
        <figure className="prose-figure prose-portrait">
          <Image
            src={photo}
            alt="Portrait of Dr. Ahsan Ul Haq, Doctor of Physical Therapy, home physiotherapist in Lahore"
            width={photoSize.width}
            height={photoSize.height}
            sizes="(max-width: 760px) 90vw, 360px"
          />
        </figure>

        <section>
          <h2>Education and training</h2>
          <p>
            Dr. Ahsan Ul Haq is a Doctor of Physical Therapy (DPT) graduate of the University
            of Lahore. During his degree he gained clinical exposure in musculoskeletal,
            neurological and paediatric rehabilitation, which are the three areas that
            make up most home physiotherapy work.
          </p>
          <h3>Clinical rotations</h3>
          <p>His training included clinical rotations at:</p>
          <ul>
            <li>Sir Ganga Ram Hospital</li>
            <li>University of Lahore Teaching Hospital</li>
            <li>Sehat Medical Complex</li>
            <li>KLP Social Security Hospital</li>
          </ul>
          <h3>Current role</h3>
          <p>He is currently working as a House Officer at UOL Noor Hospital.</p>
        </section>

        <section>
          <h2>Clinical interests</h2>
          <p>
            His clinical interests include patient assessment, therapeutic exercise,
            mobility training, gait and balance rehabilitation, and individualized treatment
            planning. In practice, that means every plan starts with a careful assessment,
            relies on exercise and movement rather than quick fixes, and is shaped around
            what the patient wants to be able to do again.
          </p>
          <p>
            These interests match the treatments offered at home: <Link href={servicePath(services[0].slug)}>pain relief
            and mobility</Link> for back, neck and shoulder problems, <Link href={servicePath(services[1].slug)}>neurological
            rehabilitation</Link> after stroke and for cerebral palsy, and <Link href={servicePath(services[2].slug)}>post-surgery
            and ACL recovery</Link>.
          </p>
        </section>

        <section>
          <h2>Why home physiotherapy</h2>
          <p>
            Many of the people who need physiotherapy most are the ones who find it hardest to
            reach a clinic: older adults, patients just home from surgery, stroke survivors and
            children with complex needs. Seeing patients at home removes that barrier and lets
            treatment focus on the real environment, such as the stairs, the bed and the chair the
            patient uses every day. Read more about <Link href="/home-physiotherapy-lahore/">home physiotherapy in Lahore</Link>.
          </p>
        </section>

        <section>
          <h2>How he works with patients</h2>
          <p>
            Every first visit begins with a conversation: what the problem is, how it started,
            what has already been tried and what the patient wants to get back to. That is followed
            by an assessment of movement, strength, balance or walking, depending on the condition.
            Any reports or instructions from the patient&apos;s doctor or surgeon are taken into account.
          </p>
          <p>
            Treatment is then explained in plain language, including what will be done during visits,
            what to practise in between and how progress will be judged. Families are encouraged to
            take part, particularly for children, older patients and people recovering from a stroke,
            because the support they give between sessions makes a real difference.
          </p>
        </section>

        <section>
          <h2>Languages</h2>
          <p>
            Sessions can be held in Urdu, English or Pahari. Clear communication matters in
            rehabilitation, because patients and families need to understand exactly what to
            practise between visits and why.
          </p>
        </section>

        <section>
          <h2>Get in touch</h2>
          <p>
            To discuss a home visit, see the <Link href="/contact/">contact page</Link>, check
            the <Link href="/areas/">areas covered</Link> or read about the <Link href="/fees/">session fee</Link>.
          </p>
        </section>
      </ContentLayout>

      <ContactCta />
    </>
  );
}
