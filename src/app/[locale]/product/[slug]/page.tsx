import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { ProductDetailActions } from '@/components/products/product-detail-actions';
import { getPublishedProductBySlug } from '@/repositories/catalog-repository';
import {
  buildBreadcrumbJsonLd,
  buildLocalizedMetadata,
  buildProductJsonLd,
} from '@/lib/seo/metadata';
import { getSiteUrl } from '@/config/site';
import type { Locale } from '@/types/domain';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale = (locale === 'en' ? 'en' : 'mr') as Locale;
  const { data: product } = await getPublishedProductBySlug(typedLocale, slug);

  if (!product) {
    return buildLocalizedMetadata({
      locale: typedLocale,
      path: `/product/${slug}`,
      title: 'Product Not Found | The Bahar Foods',
      description: 'Requested product could not be found.',
    });
  }

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: `/product/${product.slug}`,
    title: product.seo_title || `${product.name} | The Bahar Foods`,
    description:
      product.seo_description ||
      product.short_description ||
      product.description ||
      product.name,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale = (locale === 'en' ? 'en' : 'mr') as Locale;
  setRequestLocale(typedLocale);

  const t = await getTranslations('products');
  const { data: product } = await getPublishedProductBySlug(typedLocale, slug);

  if (!product) {
    notFound();
  }

  const jsonLd = buildProductJsonLd(product, typedLocale);
  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: typedLocale === 'mr' ? 'मुख्यपृष्ठ' : 'Home', url: `${siteUrl}/${typedLocale}` },
    { name: typedLocale === 'mr' ? 'सर्व उत्पादने' : 'Shop', url: `${siteUrl}/${typedLocale}/shop` },
    { name: product.name, url: `${siteUrl}/${typedLocale}/product/${product.slug}` },
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-cocoa-muted">
        <Link href="/" className="hover:text-terracotta">
          {typedLocale === 'mr' ? 'मुख्यपृष्ठ' : 'Home'}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" className="hover:text-terracotta">
          {typedLocale === 'mr' ? 'सर्व उत्पादने' : 'Shop'}
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-medium text-cocoa">
          {product.name}
        </span>
      </nav>

      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-xs font-semibold text-cocoa-muted hover:text-terracotta"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t('backToShop')}</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden border border-border-warm bg-ivory-warm">
            <Image
              src={product.cover_image_url || '/images/placeholders/sweets.svg'}
              alt={product.name}
              fill
              priority
              fetchPriority="high"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {product.is_sample ? (
              <span className="absolute top-4 left-4 border border-gold/60 bg-ivory/95 px-3 py-1 text-xs font-semibold tracking-wider text-cocoa uppercase">
                {t('sampleBadge')}
              </span>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-6">
          {product.category_name ? (
            <p className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
              {product.category_name}
            </p>
          ) : null}
          <h1 className="text-section-display font-display mt-2 font-semibold text-cocoa">
            {product.name}
          </h1>
          {product.short_description ? (
            <p className="mt-3 text-base text-cocoa-muted">{product.short_description}</p>
          ) : null}

          <ProductDetailActions product={product} />

          <div className="mt-8 space-y-4 border-t border-border-warm pt-6 text-sm">
            {product.description ? (
              <p className="leading-relaxed text-cocoa-muted">{product.description}</p>
            ) : null}

            <dl className="grid gap-3 border border-border-warm bg-ivory-warm/40 p-5">
              {product.ingredients ? (
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-cocoa uppercase">
                    {t('ingredients')}
                  </dt>
                  <dd className="mt-1 text-cocoa-muted">{product.ingredients}</dd>
                </div>
              ) : null}
              {product.allergens ? (
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-cocoa uppercase">
                    {t('allergens')}
                  </dt>
                  <dd className="mt-1 text-cocoa-muted">{product.allergens}</dd>
                </div>
              ) : null}
              {product.storage_instructions ? (
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-cocoa uppercase">
                    {t('storage')}
                  </dt>
                  <dd className="mt-1 text-cocoa-muted">{product.storage_instructions}</dd>
                </div>
              ) : null}
              {product.shelf_life_days ? (
                <div>
                  <dt className="text-xs font-semibold tracking-wider text-cocoa uppercase">
                    {t('shelfLife')}
                  </dt>
                  <dd className="mt-1 text-cocoa-muted">
                    {product.shelf_life_days} {t('days')}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
