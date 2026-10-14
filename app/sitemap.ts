import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ahmedb.dev';
  return [
    { url: base },
    { url: `${base}/about` },
    { url: `${base}/experience` },
    { url: `${base}/projects` },
    ...['field-notes', 'good-measure', 'after-hours'].map((slug) => ({
      url: `${base}/projects/${slug}`,
    })),
  ];
}
