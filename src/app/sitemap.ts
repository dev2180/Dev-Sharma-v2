import type { MetadataRoute } from "next";
import { DOSSIERS } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    ...DOSSIERS.map((d) => ({ url: `${SITE_URL}/projects/${d.slug}`, priority: 0.7 })),
  ];
}
