import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ahmedb.dev';
  return [
    { url: base },
    { url: `${base}/about` },
    { url: `${base}/experience` },
    { url: `${base}/projects` },
    ...['chas-marketplace', 'taskboard', 'stocksense', 'blogcms'].map((slug) => ({
      url: `${base}/projects/${slug}`,
    })),
  ];
}
