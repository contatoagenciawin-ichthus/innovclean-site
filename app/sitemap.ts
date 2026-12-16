import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/content";
export default function sitemap():MetadataRoute.Sitemap {
  return ["","/about","/services","/contact","/privacy"].map(path=>({url:SITE_URL+path}));
}
