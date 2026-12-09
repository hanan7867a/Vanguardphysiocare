import type { Faq } from "./types";

export const navLinks = [
  { href: "/home-physiotherapy-lahore/", label: "Home Visits" },
  { href: "/services/", label: "Treatments" },
  { href: "/areas/", label: "Areas" },
  { href: "/fees/", label: "Fees" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" }
];

export const bookingSteps = [
  { title: "Send your details", text: "Call or WhatsApp with your area, the patient's needs and a preferred time." },
  { title: "Confirm availability", text: "Visit timing is confirmed according to scheduling and location." },
  { title: "Therapy at home", text: "Your home visit is arranged once availability is confirmed." }
];

export const therapySteps = [
  { title: "Understand your needs", text: "Discuss your condition, concerns and goals." },
  { title: "Assess and plan", text: "Consider movement, function and relevant medical guidance." },
  { title: "Work towards your goals", text: "Use appropriate rehabilitation activities and review progress." }
];

/** The five FAQs from the original one-page site. The homepage shows a short selection. */
export const coreFaqs: Faq[] = [
  {
    question: "Do you provide physiotherapy at home in Lahore?",
    answer:
      "Home physiotherapy is available in selected areas of Lahore. Contact us to confirm availability for your address."
  },
  {
    question: "What is the session fee?",
    answer: "The listed physiotherapy session fee is Rs. 3,000."
  },
  {
    question: "Are appointments available every day?",
    answer:
      "Enquiries and appointment requests are accepted seven days a week. Visit timing is confirmed according to scheduling and location availability."
  },
  {
    question: "Which conditions can I enquire about?",
    answer:
      "You can enquire about back and neck pain, frozen shoulder, cerebral palsy, stroke rehabilitation, post-operative rehabilitation, sciatica, piriformis syndrome and ACL rehabilitation. Suitability is considered individually."
  },
  {
    question: "How do I arrange a home visit?",
    answer:
      "Call or message on WhatsApp with your area, the patient's needs and a preferred appointment time. The visit can be arranged after availability is confirmed."
  }
];

/** Extra questions for the full FAQ page. Only facts already on the site, or general guidance. */
export const moreFaqs: Faq[] = [
  {
    question: "Who will visit my home?",
    answer:
      "Home visits are provided by Dr. Ahsan Ul Haq, a Doctor of Physical Therapy (DPT) graduate of the University of Lahore."
  },
  {
    question: "Which languages are spoken during sessions?",
    answer: "Sessions can be held in Urdu, English or Pahari, whichever the patient and family are most comfortable with."
  },
  {
    question: "Which areas of Lahore do you cover?",
    answer:
      "The areas currently listed are Model Town, Johar Town, Township, Canal View, Westwood, Iqbal Town, Ali Town, Thokar Niaz Baig and Gulberg. If you live nearby but outside these areas, please ask; availability is confirmed for each address."
  },
  {
    question: "What should I prepare before the first visit?",
    answer:
      "Keep any medical reports, X-rays, MRI reports, prescriptions or discharge papers ready. Wear loose, comfortable clothing and, if possible, choose a room with a firm chair and a little floor space. For children and older patients, it helps if a family member is present."
  },
  {
    question: "Can physiotherapy start soon after surgery?",
    answer:
      "That depends on the operation and on your surgeon's instructions. Please share your discharge summary and any written precautions when you book, so the plan can follow them."
  },
  {
    question: "How many sessions will I need?",
    answer:
      "It depends on the condition, how long it has been present and your goals. This is discussed after the first assessment and reviewed as you progress, rather than fixed in advance."
  }
  // TODO(owner): add answers for session length, payment methods and whether the fee includes travel once confirmed.
];
