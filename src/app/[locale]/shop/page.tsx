import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ProductCard } from '@/components/products/product-card';
import { getPublishedCategories, getPublishedProducts } from '@/repositories/catalog-repository';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';
import type { Locale } from '@/types/domain';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = (locale === 'en' ? 'en' : 'mr') as Locale;

  return buildLocalizedMetadata({
    locale: typedLocale,
    path: '/shop',
    title:
      typedLocale === 'mr'
        ? 'सर्व उत्पादने | द बहार फूड्स'
        : 'Shop All Products | The Bahar Foods',
    description:
      typedLocale === 'mr'
        ? 'द बहार फूड्सची पारंपरिक मिठाई, खमंग नमकीन, फरसाण, बेकरी आणि गिफ्ट हॅम्पर्स पहा.'
        : 'Browse traditional sweets, crisp namkeen, farsan, bakery treats, and festive hampers.',
  });
}

export default async function ShopPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  const { category } = await searchParams;
  const typedLocale = (locale === 'en' ? 'en' : 'mr') as Locale;
  setRequestLocale(typedLocale);

  const t = await getTranslations('shop');
  const [categoriesRes, productsRes] = await Promise.all([
    getPublishedCategories(typedLocale),
    getPublishedProducts(typedLocale, { categorySlug: category }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-border-warm pb-8">
        <h1 className="text-section-display font-display font-semibold text-cocoa">
          {t('title')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-cocoa-muted">{t('subtitle')}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/shop"
            className={`border px-4 py-2 text-xs font-semibold transition-colors ${
              !category
                ? 'border-cocoa bg-cocoa text-ivory'
                : 'border-border-warm bg-white text-cocoa hover:border-cocoa'
            }`}
          >
            {t('allCategories')}
          </Link>
          {categoriesRes.data.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className={`border px-4 py-2 text-xs font-semibold transition-colors ${
                category === cat.slug
                  ? 'border-cocoa bg-cocoa text-ivory'
                  : 'border-border-warm bg-white text-cocoa hover:border-cocoa'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {productsRes.data.length === 0 ? (
        <p className="py-16 text-center text-sm text-cocoa-muted">{t('empty')}</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productsRes.data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
