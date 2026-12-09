import type { Section } from "./types";

/*
 * Area pages. Each one has its own copy: do not turn these into one template with the name swapped.
 *
 * TODO(owner), for every area below:
 *  - how soon a first visit can usually start there (same day / next day / within N days)
 *  - which service is actually requested most in that area (the "focus" angle below is a content
 *    choice, not a statistic; change it if your experience says otherwise)
 *  - double-check every block, road and landmark listed in `localities`
 */

export type Area = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Blocks, roads and landmarks used to describe the coverage. Verify before publishing. */
  localities: string[];
  sections: Section[];
  /** Service slugs to feature, most relevant first. */
  services: string[];
  nearby: string[];
};

export const areaPath = (slug: string) => `/areas/home-physiotherapy-${slug}-lahore/`;

export const areas: Area[] = [
  {
    slug: "model-town",
    name: "Model Town",
    title: "Home Physiotherapy in Model Town",
    description:
      "Home physiotherapy in Model Town, Lahore by Dr. Ahsan Ul Haq (DPT): back pain, elderly care and post-surgery rehab. Rs. 3,000/session. Book on WhatsApp.",
    h1: "Home physiotherapy in Model Town, Lahore",
    intro:
      "Physiotherapy visits to homes across Model Town, with a strong focus on older adults who would rather recover in familiar surroundings than travel across the city.",
    localities: ["Model Town blocks around Model Town Park", "Model Town Link Road", "Model Town Extension", "Homes towards Ferozepur Road and Kalma Chowk"],
    sections: [
      {
        heading: "Physiotherapy for families in Model Town",
        blocks: [
          "Model Town is one of Lahore's older, established neighbourhoods, and many households here look after a parent or grandparent at home. For an older person with knee pain, a stiff back or weakness after a hospital stay, a trip to a clinic can mean help getting into the car, a bumpy drive and a long wait. Home physiotherapy removes all of that.",
          "Dr. Ahsan Ul Haq visits you at home, assesses movement and strength, and builds a plan around what the patient wants to do again, whether that is walking to the garden, getting up from a low chair or managing the stairs without fear."
        ]
      },
      {
        heading: "Where we visit in Model Town",
        blocks: [
          "Home visits are offered across the lettered blocks around Model Town Park, along Link Road and in Model Town Extension, as well as nearby streets towards Ferozepur Road. If you are close to the edge of the area, just share your location when you get in touch and availability will be confirmed."
        ]
      },
      {
        heading: "Balance, falls and staying mobile",
        blocks: [
          "For older adults, a fall can change everything. Physiotherapy at home can include balance exercises, strength work for the legs and practice with everyday movements such as turning, reaching and stepping. Because the session takes place in your own house, it is possible to look at real risks too: loose rugs, poor lighting on the stairs, a bathroom without a grab point.",
          "Many patients in this group are also recovering from surgery such as a knee or hip operation. The [post-surgery rehabilitation](/services/post-surgery-acl-rehabilitation-lahore/) page explains how that recovery is structured, always within the surgeon's instructions."
        ]
      },
      {
        heading: "Getting the most from a home session",
        blocks: [
          {
            list: [
              "Choose a room with a firm chair and a little floor space",
              "Keep recent reports, prescriptions and discharge papers nearby",
              "If the patient is elderly, ask a family member to join so they can learn how to help between visits",
              "Wear loose, comfortable clothing that lets the knees and shoulders move freely"
            ]
          }
        ]
      },
      {
        heading: "After a hospital stay",
        blocks: [
          "Older adults can lose strength surprisingly quickly after even a few days in bed. Coming home from hospital is often when families notice a parent is slower to stand, less steady on their feet or nervous about walking alone. Starting gentle, guided activity at home can help rebuild that confidence step by step. Bring the discharge summary to the first visit, and mention any new medicines, as some can affect balance or energy levels."
        ]
      }
    ],
    services: ["post-surgery-acl-rehabilitation-lahore", "pain-relief-physiotherapy-lahore", "neurological-rehabilitation-lahore"],
    nearby: ["iqbal-town", "gulberg", "township"]
  },
  {
    slug: "johar-town",
    name: "Johar Town",
    title: "Home Physiotherapy in Johar Town",
    description:
      "Home physiotherapy in Johar Town, Lahore: back and neck pain, ACL and post-surgery rehab by a DPT physiotherapist. Rs. 3,000/session. Book on WhatsApp.",
    h1: "Physiotherapy at home in Johar Town, Lahore",
    intro:
      "Home visits across Johar Town for busy households, desk workers and active people recovering from sports and knee injuries.",
    localities: ["Johar Town Phase 1", "Johar Town Phase 2", "Khayaban-e-Jinnah", "Around the Expo Centre and Emporium Mall"],
    sections: [
      {
        heading: "Fitting physiotherapy into a busy Johar Town routine",
        blocks: [
          "Johar Town is a large, fast-growing part of Lahore with families, students and working professionals. When life is already full of school runs, office hours and traffic on Canal Road, finding time to sit in a clinic waiting room is difficult. A home visit means you spend the time on treatment, not on the road.",
          "Typical reasons to ask for physiotherapy include lower back pain from long hours of sitting, neck pain from laptop and phone use, and knee problems after sport or exercise."
        ]
      },
      {
        heading: "Where we visit in Johar Town",
        blocks: [
          "Visits are offered across Phase 1 and Phase 2, along Khayaban-e-Jinnah and in the blocks around the Expo Centre and Emporium Mall. If you live in one of the newer schemes on the edge of Johar Town, send your location on WhatsApp and availability will be confirmed."
        ]
      },
      {
        heading: "Sports injuries and ACL recovery",
        blocks: [
          "Cricket, football, futsal, gym training and badminton are popular across this part of the city, and twisting knee injuries are a common result. If you have injured your ACL or had reconstruction surgery, rehabilitation is usually a structured, months-long process: first controlling swelling and getting the knee straight, then building strength and balance, and finally preparing for sport.",
          "Doing the early stages at home is especially useful while you are still on crutches. You can read more on the [post-surgery and ACL rehabilitation](/services/post-surgery-acl-rehabilitation-lahore/) page."
        ]
      },
      {
        heading: "Desk-related back and neck pain",
        blocks: [
          "If you work from home or spend long days at a desk, part of your session can look at your actual set-up: chair height, screen position and how often you move. Simple changes combined with a short exercise routine are often a good starting point. See [pain relief physiotherapy](/services/pain-relief-physiotherapy-lahore/) for the conditions covered."
        ]
      },
      {
        heading: "Coming home after treatment elsewhere",
        blocks: [
          "If you have been treated by an orthopaedic surgeon, neurologist or another doctor and were advised to have physiotherapy, home visits in Johar Town can carry that advice forward. Share the doctor's notes, scans and any written precautions when you book, so the plan follows them from the very first session. This also helps avoid repeating tests or questions you have already been through."
        ]
      }
    ],
    services: ["post-surgery-acl-rehabilitation-lahore", "pain-relief-physiotherapy-lahore", "neurological-rehabilitation-lahore"],
    nearby: ["township", "canal-view", "model-town"]
  },
  {
    slug: "township",
    name: "Township",
    title: "Home Physiotherapy in Township",
    description:
      "Home physiotherapy in Township, Lahore: stroke rehabilitation, mobility and pain care by Dr. Ahsan Ul Haq (DPT). Rs. 3,000/session. Book on WhatsApp.",
    h1: "Home physiotherapy in Township, Lahore",
    intro:
      "Home visits across Township's sectors, with a particular focus on long-term rehabilitation after stroke, where steady, regular therapy at home makes the biggest difference.",
    localities: ["Township sectors A1, A2, B1 and B2", "College Road", "Peco Road", "Around Akbar Chowk"],
    sections: [
      {
        heading: "Long-term rehabilitation close to home",
        blocks: [
          "Recovery after a stroke is rarely quick. It often takes many weeks or months of regular practice, and for families in Township that can mean repeated trips with a wheelchair, a car and someone to help lift. Home physiotherapy keeps the therapy going without wearing the family out.",
          "Sessions focus on what the patient needs to do in their own house: sitting up in bed, standing from a chair, walking to the bathroom or managing a step at the front door. Practising in the real setting helps the skills carry over into daily life."
        ]
      },
      {
        heading: "Where we visit in Township",
        blocks: [
          "Visits are offered across Township's residential sectors, including A1, A2, B1 and B2, and homes near College Road, Peco Road and Akbar Chowk. If your street is not mentioned, just ask: availability is confirmed for each address."
        ]
      },
      {
        heading: "Working with carers",
        blocks: [
          "In stroke rehabilitation, what happens between visits matters as much as the visit itself. Family members and carers are shown how to help safely with transfers and walking, which exercises to repeat, and what signs mean it is time to call a doctor. This keeps progress going and reduces the risk of falls or strain for the carer.",
          "If the patient is being followed by a neurologist, their guidance and medication plan come first. Please share discharge papers and recent reports at the first visit. More detail is on the [neurological rehabilitation](/services/neurological-rehabilitation-lahore/) page."
        ]
      },
      {
        heading: "Pain care for the rest of the family",
        blocks: [
          "Carers often develop back or shoulder pain from lifting and supporting a family member. If that sounds familiar, you can ask about [pain relief physiotherapy](/services/pain-relief-physiotherapy-lahore/) too, so the person doing the caring stays well enough to keep going."
        ]
      },
      {
        heading: "Small changes that make the house safer",
        blocks: [
          "After a stroke, the layout of the home matters. During a visit you can get practical suggestions for the rooms the patient uses most, for example:",
          {
            list: [
              "A clear, clutter-free path from the bed to the bathroom",
              "A firm chair with armrests, at a height that makes standing up easier",
              "Good lighting at night, especially near steps",
              "Keeping everyday items within easy reach on the stronger side"
            ]
          }
        ]
      }
    ],
    services: ["neurological-rehabilitation-lahore", "pain-relief-physiotherapy-lahore", "post-surgery-acl-rehabilitation-lahore"],
    nearby: ["johar-town", "model-town", "iqbal-town"]
  },
  {
    slug: "canal-view",
    name: "Canal View",
    title: "Home Physiotherapy in Canal View",
    description:
      "Home physiotherapy in Canal View, Lahore: rehab after surgery and fractures, knee and back pain. DPT home visits, Rs. 3,000/session. Book on WhatsApp.",
    h1: "Home physiotherapy in Canal View, Lahore",
    intro:
      "Physiotherapy visits to homes in Canal View, particularly for people in the first weeks after an operation, when travelling to a clinic is hardest.",
    localities: ["Canal View Housing Society blocks", "Homes along the canal road nearby"],
    sections: [
      {
        heading: "Recovering after surgery in Canal View",
        blocks: [
          "After knee, hip or fracture surgery, the journey to a clinic is often the most painful part of the day: getting into a car with a stiff joint, sitting in canal-road traffic and climbing out again. Yet early, guided movement is an important part of recovery. Home physiotherapy brings that guidance to your door.",
          "Dr. Ahsan Ul Haq starts by reading your discharge summary and your surgeon's instructions, then checks movement, swelling, strength and walking. The plan moves forward step by step, never faster than your surgeon allows."
        ]
      },
      {
        heading: "Where we visit",
        blocks: [
          // TODO(owner): name the Canal View blocks/phases you cover and confirm the nearest landmarks.
          "Visits are offered across the blocks of Canal View Housing Society and nearby homes along the canal. Because this area sits close to other neighbourhoods on the list, such as Johar Town and Thokar Niaz Baig, please share your exact location so availability can be confirmed before booking."
        ]
      },
      {
        heading: "What early post-surgery sessions focus on",
        blocks: [
          {
            list: [
              "Safe ways to get in and out of bed, a chair and the car",
              "Walking with crutches or a frame, and when to progress",
              "Gentle range-of-motion exercises for the operated joint",
              "Strengthening the muscles that support it",
              "Managing stairs at home safely"
            ]
          },
          "Each session ends with a short plan for the days in between. You can read about the full approach on the [post-surgery and ACL rehabilitation](/services/post-surgery-acl-rehabilitation-lahore/) page."
        ]
      },
      {
        heading: "Other reasons to book",
        blocks: [
          "Home visits in Canal View are not only for surgery. You can also enquire about [back, neck and shoulder pain](/services/pain-relief-physiotherapy-lahore/), or [neurological rehabilitation](/services/neurological-rehabilitation-lahore/) after a stroke."
        ]
      },
      {
        heading: "When to contact your surgeon instead",
        blocks: [
          "Physiotherapy supports recovery, but some signs need your surgeon or doctor first. Contact them promptly if the wound becomes red, hot or starts to leak, if you develop a fever, if swelling or pain suddenly gets much worse, or if the calf becomes painful and swollen. If any of these appear between visits, mention them so the physiotherapy plan can pause or change as needed."
        ]
      }
    ],
    services: ["post-surgery-acl-rehabilitation-lahore", "pain-relief-physiotherapy-lahore", "neurological-rehabilitation-lahore"],
    nearby: ["johar-town", "thokar-niaz-baig", "westwood"]
  },
  {
    slug: "westwood",
    name: "Westwood",
    title: "Home Physiotherapy in Westwood",
    description:
      "Home physiotherapy in Westwood, Lahore: cerebral palsy rehab for children, pain and post-surgery care for adults. Rs. 3,000/session. Book on WhatsApp.",
    h1: "Home physiotherapy in Westwood, Lahore",
    intro:
      "Home visits in Westwood for children and adults, including play-based rehabilitation for children with cerebral palsy, delivered where they feel most at ease.",
    localities: ["Westwood Housing Society", "Homes off Raiwind Road near Thokar Niaz Baig"],
    sections: [
      {
        heading: "Therapy for children, at home",
        blocks: [
          "For a child with cerebral palsy, a clinic can be an unfamiliar and tiring place. At home, with their own toys, their own floor and their family around them, children are often calmer and more willing to try new movements. That makes home a good place for regular physiotherapy.",
          "Sessions aim to support sitting, standing, balance, coordination and walking at a level that suits the child. Exercises are built into play and everyday routines wherever possible, so they feel less like work."
        ]
      },
      {
        heading: "Where we visit",
        blocks: [
          // TODO(owner): confirm the Westwood blocks and roads you cover.
          "Visits are offered in Westwood Housing Society and nearby homes off Raiwind Road, close to Thokar Niaz Baig. Share your exact location on WhatsApp so availability can be confirmed."
        ]
      },
      {
        heading: "Parents as part of the team",
        blocks: [
          "Progress in cerebral palsy depends heavily on what happens between visits. Parents and carers are shown simple activities to repeat through the week, safe ways to position and carry the child, and how to notice small improvements. Goals are agreed together and reviewed regularly.",
          "Dr. Ahsan Ul Haq's training included paediatric and neurological rehabilitation. Suitability is always considered individually, alongside advice from the child's paediatrician or other specialists. Read more on the [neurological rehabilitation](/services/neurological-rehabilitation-lahore/) page."
        ]
      },
      {
        heading: "Care for adults too",
        blocks: [
          "Home visits in Westwood are just as available for adults, whether you have [back, neck or sciatic pain](/services/pain-relief-physiotherapy-lahore/), or are [recovering after surgery or a knee injury](/services/post-surgery-acl-rehabilitation-lahore/)."
        ]
      },
      {
        heading: "What the first visit with a child looks like",
        blocks: [
          "The first visit is mostly about getting to know the child and the family. Parents are asked about the child's history, daily routine and what they would most like to see improve, such as sitting without support, standing at a table or walking a few steps. The child is observed moving and playing, without pressure. From there, a few realistic goals are agreed and a simple plan is set out, with activities that fit into the family's day."
        ]
      }
    ],
    services: ["neurological-rehabilitation-lahore", "pain-relief-physiotherapy-lahore", "post-surgery-acl-rehabilitation-lahore"],
    nearby: ["thokar-niaz-baig", "ali-town", "canal-view"]
  },
  {
    slug: "iqbal-town",
    name: "Iqbal Town",
    title: "Home Physiotherapy in Iqbal Town",
    description:
      "Home physiotherapy in Allama Iqbal Town, Lahore: frozen shoulder, neck and back pain, mobility care. DPT visits, Rs. 3,000/session. Book on WhatsApp.",
    h1: "Home physiotherapy in Iqbal Town, Lahore",
    intro:
      "Physiotherapy visits across Allama Iqbal Town, ideal for shoulder, neck and back problems that make driving, parking and waiting in a clinic uncomfortable.",
    localities: ["Karim Block", "Nishtar Block", "Kashmir Block", "Hunza Block", "Homes around Moon Market"],
    sections: [
      {
        heading: "Skip the traffic, keep the treatment",
        blocks: [
          "Allama Iqbal Town is busy. The roads around Moon Market and Karim Block Market fill up quickly, and parking can be difficult. If turning your neck to reverse or lifting your arm to the steering wheel already hurts, a drive to a clinic is the last thing you need. With home physiotherapy, the appointment comes to you.",
          "Treatment starts with a proper assessment and moves on to exercises and advice you can repeat at home between visits."
        ]
      },
      {
        heading: "Where we visit in Iqbal Town",
        blocks: [
          "Visits are offered across Iqbal Town's named blocks, including Karim, Nishtar, Kashmir and Hunza Block, and homes around Moon Market. If your block is not listed here, please ask; availability is confirmed for each address."
        ]
      },
      {
        heading: "Frozen shoulder: a slow recovery that needs a steady plan",
        blocks: [
          "Frozen shoulder causes pain and stiffness that can last many months. It makes ordinary tasks, like putting on a shirt, combing hair or reaching a high shelf, frustrating. Recovery usually needs patience and a consistent plan rather than one intensive session.",
          "Home physiotherapy suits this well. Regular visits keep you on track, and exercises can be adapted to the furniture and space you actually have. The aim is to improve movement gradually while keeping pain at a level you can manage."
        ]
      },
      {
        heading: "Neck and back pain",
        blocks: [
          "Neck and lower back pain are also common reasons to ask for help. Sessions look at posture, how you sit and sleep, and the daily habits that may be adding to the problem. See [pain relief physiotherapy](/services/pain-relief-physiotherapy-lahore/) for everything covered, or [check the fee](/fees/) before you book."
        ]
      },
      {
        heading: "Exercising in a small space",
        blocks: [
          "You do not need a large room or any special equipment for a home session. Most exercises can be done with a chair, a wall, a doorway or a step. If your home is compact, the routine is planned around the space you have, so you can repeat it easily between visits without moving furniture."
        ]
      }
    ],
    services: ["pain-relief-physiotherapy-lahore", "post-surgery-acl-rehabilitation-lahore", "neurological-rehabilitation-lahore"],
    nearby: ["model-town", "gulberg", "township"]
  },
  {
    slug: "ali-town",
    name: "Ali Town",
    title: "Home Physiotherapy in Ali Town",
    description:
      "Home physiotherapy in Ali Town, Lahore for sciatica, piriformis syndrome and back pain. DPT home visits, Rs. 3,000/session. Book on WhatsApp.",
    h1: "Home physiotherapy in Ali Town, Lahore",
    intro:
      "Home visits in Ali Town, at the southern end of the Orange Line, for back and leg pain that makes sitting through a long commute difficult.",
    localities: ["Ali Town", "Homes near the Ali Town Orange Line station", "Raiwind Road side"],
    sections: [
      {
        heading: "When sitting is the problem",
        blocks: [
          "For many people with sciatica or piriformis syndrome, sitting is what hurts most. A long ride on a motorbike, in a rickshaw or on the train can leave pain shooting down the leg for hours afterwards. If you live in Ali Town, at the far end of the Orange Line, the journey to a clinic in the centre of the city can undo much of the benefit of the visit.",
          "Home physiotherapy avoids that. The session starts as soon as you open the door, and you can rest straight after."
        ]
      },
      {
        heading: "Where we visit",
        blocks: [
          // TODO(owner): confirm the Ali Town streets/blocks you cover.
          "Visits are offered in Ali Town, including homes near the Orange Line station and towards Raiwind Road. Neighbouring areas such as Thokar Niaz Baig and Westwood are also on the list."
        ]
      },
      {
        heading: "Sciatica and piriformis syndrome",
        blocks: [
          "Sciatica usually means pain travelling from the lower back or buttock down the leg, sometimes with tingling or numbness. Piriformis syndrome can feel very similar but is linked to a muscle deep in the hip. Because the two can overlap, the first step is a careful assessment.",
          "Treatment may include mobility exercises, stretches, strengthening and advice on positions that ease symptoms, while keeping you as active as is comfortable.",
          "Please see a doctor urgently rather than booking physiotherapy if leg pain comes with loss of bladder or bowel control, numbness around the groin, or rapidly increasing weakness in the legs."
        ]
      },
      {
        heading: "Other services in Ali Town",
        blocks: [
          "You can also ask about [post-surgery and ACL rehabilitation](/services/post-surgery-acl-rehabilitation-lahore/) or [stroke and cerebral palsy rehab](/services/neurological-rehabilitation-lahore/). The full list of conditions is on the [pain relief physiotherapy](/services/pain-relief-physiotherapy-lahore/) page."
        ]
      },
      {
        heading: "Habits to talk through at your visit",
        blocks: [
          "Alongside exercises, small daily habits often make a difference to nerve-related leg pain. These are worth discussing with your physiotherapist so the advice suits your own symptoms:",
          {
            list: [
              "How long you sit at a stretch, and how often to change position",
              "Short, regular walks rather than long periods of rest",
              "Comfortable sleeping positions and pillow support",
              "How to get on and off a motorbike or out of a car with less strain"
            ]
          }
        ]
      }
    ],
    services: ["pain-relief-physiotherapy-lahore", "post-surgery-acl-rehabilitation-lahore", "neurological-rehabilitation-lahore"],
    nearby: ["thokar-niaz-baig", "westwood", "canal-view"]
  },
  {
    slug: "thokar-niaz-baig",
    name: "Thokar Niaz Baig",
    title: "Home Physiotherapy, Thokar Niaz Baig",
    description:
      "Home physiotherapy in Thokar Niaz Baig, Lahore: back pain, knee and post-surgery rehab by Dr. Ahsan Ul Haq (DPT). Rs. 3,000/session. Book on WhatsApp.",
    h1: "Home physiotherapy in Thokar Niaz Baig, Lahore",
    intro:
      "Physiotherapy visits around Thokar Niaz Baig, so you can avoid one of Lahore's busiest junctions while you recover.",
    localities: ["Around the Thokar Niaz Baig junction", "Multan Road side", "Raiwind Road side", "Near the Thokar Niaz Baig Orange Line station"],
    sections: [
      {
        heading: "Avoid the junction, not the treatment",
        blocks: [
          "Thokar Niaz Baig is where Multan Road, Raiwind Road and Canal Road meet, near the start of the motorway towards Islamabad. It is a busy junction at most hours. For someone with acute back pain or a freshly operated knee, sitting in that traffic on the way to a clinic is exhausting. A home visit means you can stay put.",
          "Each session starts with a conversation and an assessment, followed by treatment and a clear plan for the days between visits."
        ]
      },
      {
        heading: "Where we visit",
        blocks: [
          "Visits are offered in residential areas around the Thokar Niaz Baig junction, on both the Multan Road and Raiwind Road sides, and near the Orange Line station. Nearby areas on the list include Ali Town, Westwood and Canal View."
        ]
      },
      {
        heading: "Back pain from long hours on the road",
        blocks: [
          "Driving or riding for long periods, whether for work or a daily commute, can leave the lower back stiff and sore. Physiotherapy can help you understand which movements and positions aggravate the pain and build a routine of mobility and strengthening exercises. Advice on seating, breaks and lifting is part of the plan. Read more on [pain relief physiotherapy](/services/pain-relief-physiotherapy-lahore/)."
        ]
      },
      {
        heading: "After surgery or injury",
        blocks: [
          "If you are home after an operation or a knee ligament injury, the early weeks of rehabilitation are often the hardest to travel for. Home sessions follow your surgeon's precautions and progress at a safe pace. See [post-surgery and ACL rehabilitation](/services/post-surgery-acl-rehabilitation-lahore/) for the full approach, and the [fees page](/fees/) for what a session costs."
        ]
      },
      {
        heading: "Care for older relatives",
        blocks: [
          "Many households around Thokar Niaz Baig include older family members who rarely leave the house. If a parent has become weaker, unsteady or less active, home sessions can work on standing, walking and balance in the rooms they actually use. For an older relative recovering from a stroke, see [neurological rehabilitation](/services/neurological-rehabilitation-lahore/). Family members are welcome to join and learn how to help safely."
        ]
      }
    ],
    services: ["pain-relief-physiotherapy-lahore", "post-surgery-acl-rehabilitation-lahore", "neurological-rehabilitation-lahore"],
    nearby: ["ali-town", "westwood", "canal-view"]
  },
  {
    slug: "gulberg",
    name: "Gulberg",
    title: "Home Physiotherapy in Gulberg",
    description:
      "Home physiotherapy in Gulberg, Lahore for neck pain, back pain and desk-work posture problems. Dr. Ahsan Ul Haq (DPT), Rs. 3,000. Book on WhatsApp.",
    h1: "Home physiotherapy in Gulberg, Lahore",
    intro:
      "Home visits across Gulberg for professionals and families, with a focus on neck, back and shoulder pain linked to long hours at a desk.",
    localities: ["Gulberg I to V", "Main Boulevard Gulberg", "MM Alam Road", "Around Liberty Market"],
    sections: [
      {
        heading: "Physiotherapy that fits around work",
        blocks: [
          "Gulberg is home to many of Lahore's offices, banks and agencies, and to the people who work long hours in them. Neck pain, upper back tightness and lower back pain are common results of sitting at a screen all day. Getting to a clinic around office hours, through Main Boulevard traffic, can be hard to fit in. A home visit makes it easier to stay consistent with treatment.",
          "Appointment times are confirmed according to scheduling and location, so it helps to share a few preferred time slots when you get in touch."
        ]
      },
      {
        heading: "Where we visit in Gulberg",
        blocks: [
          "Visits are offered across Gulberg I to V, including homes and apartments near Main Boulevard, MM Alam Road and Liberty Market. If you live in an apartment building, just share the building name and floor when booking."
        ]
      },
      {
        heading: "Neck pain and posture",
        blocks: [
          "Posture is not about sitting perfectly straight all day. It is about variety: changing position, taking short breaks and keeping the neck and upper back strong and mobile. During a home session you can show your physiotherapist how you usually work, whether at a desk, on the sofa or on your phone, and get practical changes that suit your space.",
          {
            list: [
              "Assessment of neck, shoulder and upper back movement",
              "Exercises for mobility and strength you can do at a desk",
              "Advice on screen height, chair and break routines",
              "A short daily routine to keep the improvement going"
            ]
          }
        ]
      },
      {
        heading: "Beyond desk pain",
        blocks: [
          "Families in Gulberg can also ask about [rehabilitation after surgery](/services/post-surgery-acl-rehabilitation-lahore/), [stroke rehabilitation](/services/neurological-rehabilitation-lahore/) for an older relative, or [frozen shoulder and sciatica](/services/pain-relief-physiotherapy-lahore/)."
        ]
      },
      {
        heading: "Headaches, tight shoulders and screen time",
        blocks: [
          "Some people with desk-related neck pain also notice tension headaches or tight shoulders by the end of the working day. While a doctor should check any new, severe or unusual headache, physiotherapy can look at whether neck and shoulder posture, muscle tension and long, unbroken screen time are part of the picture. The aim is a routine that is realistic for a busy working week, not a list of exercises you never have time for."
        ]
      }
    ],
    services: ["pain-relief-physiotherapy-lahore", "post-surgery-acl-rehabilitation-lahore", "neurological-rehabilitation-lahore"],
    nearby: ["model-town", "iqbal-town", "johar-town"]
  }
];

export const getArea = (slug: string) => areas.find((area) => area.slug === slug);
