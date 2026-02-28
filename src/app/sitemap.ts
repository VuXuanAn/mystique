import { MetadataRoute } from "next";
import {
  getCategories,
  getSections,
  getArticles,
  getAllLocales,
} from "@/lib/api";
import { Locale } from "@/types";
import { generateSlug } from "@/lib/utils";

export const dynamic = "force-static";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://help.swag.live";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = await getAllLocales();
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of locales) {
    // Home
    entries.push({
      url: `${BASE_URL}/${lang}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    });

    const categories = await getCategories(lang as Locale);

    for (const category of categories) {
      // Category pages
      entries.push({
        url: `${BASE_URL}/${lang}/categories/${category.id}-${generateSlug(category.title)}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });

      const sections = await getSections(lang as Locale, category.id);

      for (const section of sections) {
        // Section pages
        entries.push({
          url: `${BASE_URL}/${lang}/sections/${section.id}-${generateSlug(section.title)}`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.6,
        });

        const articles = await getArticles(lang as Locale, section.id);

        for (const article of articles) {
          // Article pages
          entries.push({
            url: `${BASE_URL}/${lang}/articles/${article.id}-${generateSlug(article.title)}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.5,
          });
        }
      }
    }
  }

  return entries;
}
