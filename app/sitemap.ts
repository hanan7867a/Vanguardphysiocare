import type { MetadataRoute } from "next";
import { absoluteUrl, contentUpdated } from "./site";
import { services, servicePath } from "./lib/services";
import { areas, areaPath } from "./lib/areas";

// lastmod is the date the content last changed (contentUpdated in app/site.ts), not the build date.
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified: contentUpdated,
    changeFrequency: "monthly",
    priority
  });

  return [
    entry("/", 1),
    entry("/home-physiotherapy-lahore/", 0.9),
    entry("/services/", 0.7),
    ...services.map((service) => entry(servicePath(service.slug), 0.8)),
    entry("/areas/", 0.7),
    ...areas.map((area) => entry(areaPath(area.slug), 0.7)),
    entry("/fees/", 0.6),
    entry("/about/", 0.6),
    entry("/faq/", 0.5),
    entry("/contact/", 0.6)
  ];
}
