import type { Section } from "./types";

export type Condition = { name: string; summary: string };

export type Service = {
  slug: string;
  /** Anchor id used on the old one-page site; kept on the homepage so old links still land. */
  legacyAnchor: string;
  name: string;
  short: string;
  icon: "pulse" | "network" | "shield";
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  cardText: string;
  image: string;
  alt: string;
  conditions: Condition[];
  sections: Section[];
  /** Area slugs to cross-link from this service page. */
  relatedAreas: string[];
};

export const servicePath = (slug: string) => `/services/${slug}/`;

export const services: Service[] = [
  {
    slug: "pain-relief-physiotherapy-lahore",
    legacyAnchor: "pain-relief",
    name: "Pain Relief & Mobility",
    short: "Pain Relief",
    icon: "pulse",
    title: "Back & Neck Pain Physiotherapy Lahore",
    description:
      "Back pain, neck pain, frozen shoulder and sciatica physiotherapy at home in Lahore by Dr. Ahsan Ul Haq (DPT). Rs. 3,000/session. Book on WhatsApp.",
    h1: "Pain relief physiotherapy at home in Lahore",
    eyebrow: "Back · Neck · Shoulder · Sciatica",
    intro:
      "Physiotherapy for back pain, neck pain, frozen shoulder, sciatica and piriformis syndrome, delivered in your own home by Dr. Ahsan Ul Haq, Doctor of Physical Therapy.",
    cardText:
      "Physiotherapy for back, neck, shoulder and nerve-related pain, planned around your movement and everyday function.",
    image: "/images/therapy/pain-relief.svg",
    alt: "Illustration of the spine with the lower back highlighted, representing back pain, neck pain and sciatica physiotherapy",
    conditions: [
      { name: "Back & Lower Back Pain", summary: "Individualized physiotherapy to address discomfort, movement limitations and everyday function." },
      { name: "Neck Pain", summary: "Assessment-led care and suitable exercises to support neck mobility and comfortable movement." },
      { name: "Frozen Shoulder", summary: "A tailored rehabilitation approach to work on shoulder movement and functional use of the arm." },
      { name: "Sciatica", summary: "Assessment and individualized movement guidance for symptoms associated with sciatica." },
      { name: "Piriformis Syndrome", summary: "Appropriate mobility, exercise and activity guidance based on the patient's presentation." }
    ],
    sections: [
      {
        heading: "Why treat pain at home?",
        blocks: [
          "When your back, neck or shoulder hurts, the trip to a clinic can be the hardest part of the day. Sitting in traffic, climbing stairs and waiting in a queue often make pain worse before treatment has even started. A home visit removes that journey. The session happens where you actually live, sit, sleep and work, so the advice you get fits your real routine.",
          "Treating pain at home also lets your physiotherapist see the things that may be keeping the problem going: the chair you sit in for hours, the height of your bed, the way you lift a child or a bucket of water. Small changes to these everyday habits are often as useful as the exercises themselves."
        ]
      },
      {
        heading: "Conditions treated",
        blocks: [
          {
            h3: "Back and lower back pain",
            text: "Lower back pain is one of the most common reasons people look for a physiotherapist. It can start after lifting, a long drive or for no clear reason at all. Physiotherapy focuses on finding which movements are painful, building strength and flexibility in the back and hips, and helping you return to normal activity with confidence."
          },
          {
            h3: "Neck pain",
            text: "Neck pain is often linked to long hours on phones and laptops, poor sleeping positions or stress. Your session looks at neck and upper back movement, posture through the day and simple exercises you can repeat at home or at your desk."
          },
          {
            h3: "Frozen shoulder",
            text: "Frozen shoulder causes pain and gradual stiffness that can make it hard to dress, comb your hair or reach a shelf. Recovery is usually slow, so a steady, well-paced plan matters. Treatment works on shoulder movement and on using the arm for daily tasks without flaring the pain."
          },
          {
            h3: "Sciatica",
            text: "Sciatica is pain that travels from the lower back or buttock down the leg, sometimes with tingling or numbness. Physiotherapy assesses what is irritating the nerve and gives you movement guidance and positions that can ease symptoms while you stay as active as is comfortable."
          },
          {
            h3: "Piriformis syndrome",
            text: "Piriformis syndrome is buttock pain, sometimes spreading down the leg, linked to the piriformis muscle deep in the hip. It can feel similar to sciatica, which is why a careful assessment comes first. Treatment usually combines mobility work, stretching and strengthening matched to how you move."
          }
        ]
      },
      {
        heading: "What a pain relief session may include",
        blocks: [
          "Every plan starts with an assessment: when the pain started, what makes it better or worse, your medical history and your goals. After that, treatment is chosen to suit you. Depending on your condition, a session may include:",
          {
            list: [
              "Checking posture, movement and strength to understand where the pain comes from",
              "Guided exercises for mobility, flexibility and strength",
              "Advice on sitting, sleeping, lifting and working positions in your own home",
              "A short home exercise routine you can follow between visits",
              "Review of your progress at each visit, with the plan adjusted as you improve"
            ]
          }
          // TODO(owner): confirm whether any equipment (for example TENS, heat packs or ultrasound) is brought to home visits, and add it here if so.
        ]
      },
      {
        heading: "When to see a doctor first",
        blocks: [
          "Physiotherapy is not the right first step for every kind of pain. Please seek urgent medical help, not a physiotherapy appointment, if back pain comes with loss of bladder or bowel control, numbness around the groin or inner thighs, weakness in both legs that is getting worse, fever, unexplained weight loss, or pain after a serious fall or accident. If you are unsure, speak to your doctor and share their advice when you book."
        ]
      },
      {
        heading: "Fee and booking",
        blocks: [
          "Each home session is [Rs. 3,000](/fees/). To book, send a WhatsApp message or call with your area, a short description of the pain and a preferred time. If you have X-rays, MRI reports or a doctor's note, keep them ready for the first visit. You can also read the [frequently asked questions](/faq/) or see [how home physiotherapy in Lahore works](/home-physiotherapy-lahore/)."
        ]
      }
    ],
    relatedAreas: ["gulberg", "johar-town", "iqbal-town", "ali-town"]
  },
  {
    slug: "neurological-rehabilitation-lahore",
    legacyAnchor: "neuro-rehabilitation",
    name: "Neurological Rehabilitation",
    short: "Neuro Rehab",
    icon: "network",
    title: "Stroke & Cerebral Palsy Rehab, Lahore",
    description:
      "Stroke and cerebral palsy rehabilitation at home in Lahore: mobility, balance, gait and daily function, by Dr. Ahsan Ul Haq (DPT). Book on WhatsApp.",
    h1: "Neurological rehabilitation at home in Lahore",
    eyebrow: "Stroke · Cerebral Palsy",
    intro:
      "Home-based rehabilitation for stroke and cerebral palsy, focused on mobility, balance, coordination and the everyday tasks that matter most to the patient and family.",
    cardText:
      "Rehabilitation for stroke and cerebral palsy, focused on mobility, balance, coordination and daily function.",
    image: "/images/therapy/neuro-rehabilitation.svg",
    alt: "Illustration of a head with a glowing neural network, representing stroke and cerebral palsy rehabilitation",
    conditions: [
      { name: "Stroke Rehabilitation", summary: "Rehabilitation activities focused on movement, balance, mobility and daily function." },
      { name: "Cerebral Palsy Rehabilitation", summary: "Goal-focused support for mobility, balance, coordination and functional activities." }
    ],
    sections: [
      {
        heading: "Why neurological rehab works well at home",
        blocks: [
          "After a stroke, or for a child living with cerebral palsy, getting to a clinic can be a major effort for the whole family. It often needs a wheelchair, a car, help on the stairs and a long wait. Home visits remove that burden so the energy goes into therapy instead of travel.",
          "There is a second benefit. Neurological rehabilitation is about relearning real tasks: getting out of bed, standing up from a chair, walking to the bathroom, climbing your own stairs. Practising these in the place where they actually happen makes the work practical and easier to repeat between sessions."
        ]
      },
      {
        heading: "Stroke rehabilitation",
        blocks: [
          "A stroke can affect strength, sensation, balance, speech and confidence. Physiotherapy focuses on the movement side of recovery. Depending on the person, sessions may work on:",
          {
            list: [
              "Sitting balance, standing up and safe transfers between bed, chair and toilet",
              "Walking practice, gait training and the safe use of a walking aid if one is needed",
              "Strength and control in the affected arm and leg",
              "Balance work to reduce the risk of falls at home",
              "Exercises family members can help with between visits"
            ]
          },
          "Recovery after stroke is different for everyone. Goals are set together with the patient and family and reviewed regularly. Therapy should follow the guidance of the treating neurologist or doctor, so please share discharge papers and medication details at the first visit."
        ]
      },
      {
        heading: "Cerebral palsy rehabilitation",
        blocks: [
          "Cerebral palsy affects movement and posture in different ways from child to child. Physiotherapy aims to support mobility, balance, coordination and functional activities, such as sitting, standing, walking or playing, at a level that suits the child.",
          "Children are often more relaxed in their own home, with familiar toys and family around them. Sessions can use play and everyday routines to make exercises more engaging. Parents and carers are shown how to continue simple activities through the week, because steady practice between visits matters as much as the visit itself.",
          "Dr. Ahsan Ul Haq's clinical training included exposure to paediatric and neurological rehabilitation. Suitability for home therapy is always considered individually, and the plan should fit alongside any advice from the child's paediatrician or other specialists."
        ]
      },
      {
        heading: "Involving the family",
        blocks: [
          "Families play a big part in neurological recovery. Where possible, a family member or carer should be present during sessions to learn safe ways to help with moving, standing and walking. You will be shown what to practise, how often, and what to avoid, so the work continues safely between visits."
        ]
      },
      {
        heading: "Fee and booking",
        blocks: [
          "Each home session is [Rs. 3,000](/fees/). Send a WhatsApp message or call with the patient's area, the condition, when it started and a preferred time. Neurological rehab usually runs over many weeks, so it is worth asking about regular scheduling when you book. See [all areas covered](/areas/) or [contact Dr. Ahsan](/contact/) directly."
        ]
      }
    ],
    relatedAreas: ["township", "westwood", "model-town", "canal-view"]
  },
  {
    slug: "post-surgery-acl-rehabilitation-lahore",
    legacyAnchor: "post-surgery-recovery",
    name: "Post-Surgery & ACL Recovery",
    short: "Post-Surgery",
    icon: "shield",
    title: "Post-Surgery & ACL Rehab in Lahore",
    description:
      "Post-surgery and ACL rehabilitation at home in Lahore, following your surgeon's guidance. Dr. Ahsan Ul Haq (DPT), Rs. 3,000/session. Book on WhatsApp.",
    h1: "Post-surgery & ACL rehabilitation at home in Lahore",
    eyebrow: "Post-operative · ACL",
    intro:
      "Progressive recovery after surgery or ligament injury, guided by your recovery stage and your surgeon's precautions, without the strain of travelling to a clinic.",
    cardText:
      "Progressive recovery after surgery or ligament injury, guided by your recovery stage and the surgeon's precautions.",
    image: "/images/therapy/post-surgery-recovery.svg",
    alt: "Illustration of a knee joint with the ACL highlighted, representing post-operative and ACL rehabilitation",
    conditions: [
      { name: "Post-Operative Rehabilitation", summary: "Progressive rehabilitation guided by the procedure, recovery stage and surgeon's precautions." },
      { name: "ACL Rehabilitation", summary: "Progressive range-of-motion, strengthening and functional rehabilitation activities." }
    ],
    sections: [
      {
        heading: "Recovering from surgery at home",
        blocks: [
          "The first weeks after an operation are when travelling is hardest. Stitches, swelling, crutches and pain make even a short car ride tiring. Yet this is also the time when guided movement and exercise matter most. Home physiotherapy brings the rehabilitation to you, so you can start or continue your recovery without the journey.",
          "Working at home also means your physiotherapist can help you manage your real surroundings safely: getting in and out of bed, using the bathroom, sitting on your own sofa and going up and down your stairs."
        ]
      },
      {
        heading: "Post-operative rehabilitation",
        blocks: [
          "You can enquire about rehabilitation after many types of surgery, for example after knee or hip surgery, fracture fixation or other orthopaedic procedures. The plan depends on the operation, how long ago it was and the precautions your surgeon has set. Typical goals include:",
          {
            list: [
              "Regaining safe range of movement in the operated joint",
              "Rebuilding strength in the muscles around it",
              "Walking safely, first with an aid if needed, then progressing as advised",
              "Returning to daily tasks such as stairs, prayer positions and household work",
              "Reducing stiffness and supporting confidence in moving again"
            ]
          },
          "Your surgeon's instructions always come first. Please keep your discharge summary, operation notes and any written exercise or weight-bearing instructions ready for the first visit."
        ]
      },
      {
        heading: "ACL rehabilitation",
        blocks: [
          "The anterior cruciate ligament (ACL) is one of the main stabilising ligaments of the knee. It is often injured during sports involving twisting, sudden stops or landing from a jump. Some people have reconstruction surgery; others are managed without surgery. In both cases, structured rehabilitation is a central part of recovery.",
          {
            h3: "Early stage",
            text: "The focus is on controlling swelling, getting the knee fully straight, regaining bend and switching the thigh muscles back on, within the limits your surgeon has given."
          },
          {
            h3: "Middle stage",
            text: "Strength, balance and walking quality are built up step by step. Exercises become more demanding as the knee tolerates them."
          },
          {
            h3: "Later stage",
            text: "Functional work prepares you for your normal activities, and for sport if that is your goal. Return to sport is a decision made with your surgeon based on your progress, not on a fixed date."
          }
        ]
      },
      {
        heading: "Fee and booking",
        blocks: [
          "Each home session is [Rs. 3,000](/fees/). When you get in touch, mention the operation, its date, your area and a preferred time. Read more about [home physiotherapy in Lahore](/home-physiotherapy-lahore/), check the [areas covered](/areas/) or go straight to the [contact page](/contact/)."
        ]
      }
    ],
    relatedAreas: ["johar-town", "thokar-niaz-baig", "canal-view", "model-town"]
  }
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
