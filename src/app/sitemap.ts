import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/config/site';
import { getPublishedProducts } from '@/repositories/catalog-repository';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const { data: products } = await getPublishedProducts('mr');

  const staticRoutes = ['', '/shop'].map((path) => ({
    url: `${siteUrl}/mr${path}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        'mr-IN': `${siteUrl}/mr${path}`,
        'en-IN': `${siteUrl}/en${path}`,
      },
    },
  }));

  const productRoutes = products.map((product) => ({
    url: `${siteUrl}/mr/product/${product.slug}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        'mr-IN': `${siteUrl}/mr/product/${product.slug}`,
        'en-IN': `${siteUrl}/en/product/${product.slug}`,
      },
    },
  }));

  return [...staticRoutes, ...productRoutes];
}
