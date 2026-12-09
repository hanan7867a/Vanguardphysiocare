import type { Metadata } from "next";
import { absoluteUrl, phoneInternational, photo, photoSize, siteName, siteUrl } from "../site";

/** Appended to every page title: "<Page topic> | Vanguard Physio Care". Keep topic + suffix under 60 characters. */
export const titleSuffix = ` | ${siteName}`;

type PageMeta = {
  /** Page topic only; the brand suffix is added here. */
  title: string;
  /** Under 155 characters: main keyword, area/city and a call to action. */
  description: string;
  path: string;
};

/** Unique title, description, self-referencing canonical and Open Graph / Twitter tags for one page. */
export function pageMetadata({ title: topic, description, path }: PageMeta): Metadata {
  const title = `${topic}${titleSuffix}`;
  const url = absoluteUrl(path);
  const image = { url: absoluteUrl(photo), ...photoSize, alt: "Dr. Ahsan Ul Haq, home physiotherapist in Lahore" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_PK", url, siteName, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] }
  };
}

export const practiceId = `${siteUrl}/#practice`;
export const personId = `${siteUrl}/about/#ahsan-ul-haq`;

/** The practice's schema.org types. Physiotherapy is a MedicalBusiness subtype (and so a LocalBusiness). */
export const practiceTypes = ["MedicalBusiness", "Physiotherapy"];

/** Short reference to the practice for use inside other pages' structured data (full entity lives on the homepage). */
export const practiceRef = {
  "@type": practiceTypes,
  "@id": practiceId,
  name: siteName,
  url: `${siteUrl}/`,
  telephone: `+${phoneInternational}`
};

/**
 * Dr. Ahsan Ul Haq as a schema.org Person. "Physician" is not used: in schema.org it is a medical-practice
 * (organization) type for medical doctors, and a DPT physiotherapist is neither.
 * Only facts visible on the site: DPT, University of Lahore, current role, languages.
 */
export const doctorSchema = {
  "@type": "Person",
  "@id": personId,
  name: "Ahsan Ul Haq",
  honorificPrefix: "Dr.",
  jobTitle: "Physiotherapist, Doctor of Physical Therapy (DPT)",
  url: absoluteUrl("/about/"),
  image: absoluteUrl(photo),
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Lahore" },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "Doctor of Physical Therapy (DPT)",
    credentialCategory: "degree",
    recognizedBy: { "@type": "CollegeOrUniversity", name: "University of Lahore" }
  },
  hasOccupation: { "@type": "Occupation", name: "Physiotherapist" },
  knowsLanguage: ["Urdu", "English", "Pahari"]
};
