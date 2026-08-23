import type { MetadataRoute } from "next"

import { notaria } from "@/data/notaria"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${notaria.contacto.sitio}/sitemap.xml`,
  }
}
