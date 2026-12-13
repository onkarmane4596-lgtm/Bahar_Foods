import type { Metadata } from 'next';
import { getSiteUrl, siteConfig } from '@/config/site';
import type { Locale, ProductRecord } from '@/types/domain';

export function buildLocalizedMetadata(options: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = options.path === '/' ? '' : options.path;
  const canonical = `${siteUrl}/${options.locale}${normalizedPath}`;

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical,
      languages: {
        'mr-IN': `${siteUrl}/mr${normalizedPath}`,
        'en-IN': `${siteUrl}/en${normalizedPath}`,
        'x-default': `${siteUrl}/mr${normalizedPath}`,
      },
    },
    openGraph: {
      title: options.title,
      description: options.description,
      url: canonical,
      siteName: siteConfig.brandName[options.locale],
      locale: options.locale === 'mr' ? 'mr_IN' : 'en_IN',
      type: 'website',
    },
  };
}

export function buildLocalBusinessJsonLd(locale: Locale) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.brandName[locale],
    alternateName: locale === 'mr' ? siteConfig.brandName.en : siteConfig.brandName.mr,
    url: `${siteUrl}/${locale}`,
    telephone: siteConfig.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Chandni Chowk, Vita–Mayani Road, Mayani',
      addressLocality: 'Mayani',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    areaServed: [...siteConfig.regionalSeo.primary, ...siteConfig.regionalSeo.secondary],
    sameAs: [siteConfig.contact.instagramUrl, siteConfig.contact.youtubeUrl],
  };
}

export function buildProductJsonLd(product: ProductRecord, locale: Locale) {
  const siteUrl = getSiteUrl();
  const defaultVariant =
    product.variants.find((v) => v.is_default) ?? product.variants[0] ?? null;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.short_description || product.description || undefined,
    sku: defaultVariant?.sku,
    brand: {
      '@type': 'Brand',
      name: siteConfig.brandName[locale],
    },
    offers: defaultVariant
      ? {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: (defaultVariant.price_paise / 100).toFixed(2),
          availability:
            defaultVariant.stock_quantity > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          url: `${siteUrl}/${locale}/product/${product.slug}`,
        }
      : undefined,
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
