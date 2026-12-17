import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/content";
export default function robots():MetadataRoute.Robots {
  if(process.env.VERCEL_ENV==="preview") return {rules:{userAgent:"*",disallow:"/"}};
  return {rules:{userAgent:"*",allow:"/"},sitemap:SITE_URL+"/sitemap.xml"};
}
