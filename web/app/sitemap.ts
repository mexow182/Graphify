import type { MetadataRoute } from "next"

import { notaria } from "@/data/notaria"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: notaria.contacto.sitio,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ]
}
