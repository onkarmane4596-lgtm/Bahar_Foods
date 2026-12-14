import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { HeroSection } from '@/components/home/hero-section';
import { HomeSections } from '@/components/home/home-sections';
import { getPublishedCategories, getPublishedProducts } from '@/repositories/catalog-repository';
import { buildLocalBusinessJsonLd, buildLocalizedMetadata } from '@/lib/seo/metadata';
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
    path: '/',
    title:
      typedLocale === 'mr'
        ? 'द बहार फूड्स | अस्सल चवीची बहार — मायणी, सातारा'
        : 'The Bahar Foods | Authentic Maharashtrian Sweets, Namkeen & Hampers',
    description:
      typedLocale === 'mr'
        ? 'मायणी, ता. खटाव, जि. सातारा येथील पारंपरिक मिठाई, खमंग नमकीन, फरसाण, बेकरी उत्पादने आणि सणासुदीचे गिफ्ट हॅम्पर्स.'
        : 'Traditional Maharashtrian sweets, artisanal namkeen, fresh farsan, bakery delights, dry fruits, and festive hampers from Mayani, Satara.',
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = (locale === 'en' ? 'en' : 'mr') as Locale;
  setRequestLocale(typedLocale);

  const [categoriesRes, productsRes] = await Promise.all([
    getPublishedCategories(typedLocale),
    getPublishedProducts(typedLocale, { featuredOnly: true }),
  ]);

  const jsonLd = buildLocalBusinessJsonLd(typedLocale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection featuredProducts={productsRes.data} />
      <HomeSections
        categories={categoriesRes.data}
        featuredProducts={productsRes.data}
      />
    </>
  );
}
