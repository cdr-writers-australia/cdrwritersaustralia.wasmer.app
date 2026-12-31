import type { MetadataRoute } from "next";
import { SITE } from "../lib/data";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/websites/", "/listings/", "/brand-hub/", "/faq/"].map((p) => ({ url: SITE + p }));
}
