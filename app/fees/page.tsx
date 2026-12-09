import Link from "next/link";
import { pageMetadata } from "../lib/seo";
import { bookingSteps } from "../lib/content";
import { services, servicePath } from "../lib/services";
import { sessionFee } from "../site";
import { ContactCta, ContentLayout, LinkCards, PageHero } from "../components/page-parts";

const path = "/fees/";

export const metadata = pageMetadata({
  title: "Home Physiotherapy Fees in Lahore",
  description:
    "Home physiotherapy in Lahore costs Rs. 3,000 per session in every listed area. See what a session includes and how booking works. Book on WhatsApp.",
  path
});

/*
 * TODO(owner): confirm and add:
 *  - does Rs. 3,000 include travel to every listed area?
 *  - typical session length (minutes)
 *  - payment methods (cash, bank transfer, JazzCash, Easypaisa...)
 *  - any package or multi-session price
 *  - cancellation / rescheduling policy
 */

export default function FeesPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Fees", path }]}
        eyebrow="Session fee"
        title="Home physiotherapy fees in Lahore"
        intro={`One clear price: ${sessionFee} per home physiotherapy session, in every listed area of Lahore. Know the fee before you book.`}
      />

      <ContentLayout
        aside={
          <LinkCards
            title="Plan your visit"
            links={[
              { href: "/areas/", title: "Areas covered", text: "Nine areas of Lahore", icon: "pin" },
              { href: "/services/", title: "Treatments", text: "Three recovery programs", icon: "pulse" },
              { href: "/contact/", title: "Contact", text: "Call, WhatsApp or email", icon: "phone" }
            ]}
          />
        }
      >
        <section>
          <h2>The session fee</h2>
          <div className="fee-card fee-card-inline">
            <div>
              <p className="fee-label">Home session</p>
              <h3>One price, <span className="accent">every listed area.</span></h3>
              <p className="fee-sub">Physiotherapy at your home in Lahore</p>
            </div>
            <div className="fee-price">
              <strong>{sessionFee}</strong>
              <span>per session</span>
            </div>
          </div>
          <p>
            The fee is the same whichever <Link href={servicePath(services[0].slug)}>treatment</Link> you
            need and whichever of the <Link href="/areas/">listed areas</Link> you live in. You will know
            the cost before the visit is confirmed, so there are no surprises.
          </p>
        </section>

        <section>
          <h2>What a home session includes</h2>
          <p>Each session is with Dr. Ahsan Ul Haq, Doctor of Physical Therapy, at your home. A session typically involves:</p>
          <ul>
            <li><strong>Listening to you:</strong> your condition, concerns, medical history and goals</li>
            <li><strong>Assessment:</strong> how you move, your strength and balance, and any relevant medical guidance or reports</li>
            <li><strong>Treatment:</strong> rehabilitation activities and exercises chosen for your condition and stage of recovery</li>
            <li><strong>Advice for your home:</strong> practical guidance on sitting, sleeping, lifting, walking or stairs in your own surroundings</li>
            <li><strong>A plan for between visits:</strong> simple exercises to practise on your own or with family help</li>
            <li><strong>Progress review:</strong> at later visits, checking how you are doing and adjusting the plan</li>
          </ul>
          <p>
            The first visit usually spends more time on assessment and planning. Later visits
            focus more on treatment and progression.
          </p>
        </section>

        <section>
          <h2>How booking works</h2>
          <ol className="steps">
            {bookingSteps.map((step, index) => (
              <li className="step" key={step.title}>
                <span className="step-num">0{index + 1}</span>
                <span><h3>{step.title}</h3><p>{step.text}</p></span>
              </li>
            ))}
          </ol>
          <p>
            Enquiries are accepted seven days a week. When you message, include your area or a
            location pin, a short description of the problem, and two or three times that suit you.
          </p>
        </section>

        <section>
          <h2>Getting the most from each session</h2>
          <p>
            A home visit is most useful when the time goes into treatment rather than paperwork.
            Keep reports, X-rays, scans and any discharge papers in one place before the first visit.
            Wear comfortable clothing, and choose a room with a firm chair and a little floor space.
            Most importantly, practise the exercises you are given between visits: steady practice
            at home is where much of the progress happens.
          </p>
        </section>

        <section>
          <h2>How many sessions will I need?</h2>
          <p>
            That depends on the condition, how long it has been there and what you want to
            achieve. A recent bout of neck pain is very different from recovery after a stroke
            or an ACL reconstruction. The number and frequency of sessions are discussed after the
            first assessment and reviewed as you progress, rather than fixed in advance. For more
            answers, see the <Link href="/faq/">FAQ</Link>.
          </p>
        </section>
      </ContentLayout>

      <ContactCta />
    </>
  );
}
