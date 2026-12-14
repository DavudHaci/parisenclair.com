import type { MetadataRoute } from 'next';
import { brands } from '@/data/brands';
import { site } from '@/data/site';

// Généré au build (export statique) : /sitemap.xml
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain}`;
  const now = new Date();
  const pages = ['/', '/methodologie/', '/mentions-legales/', '/conditions-generales/', '/confidentialite/'];
  return [
    ...pages.map((p) => ({
      url: `${base}${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: p === '/' ? 1 : 0.3,
    })),
    ...brands.map((b) => ({
      url: `${base}/avis/${b.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
