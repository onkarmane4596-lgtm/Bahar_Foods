import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/mr', '/en', '/mr/shop', '/en/shop', '/mr/product/', '/en/product/'],
        disallow: ['/admin', '/admin/', '/api/', '/mr/account', '/en/account'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
