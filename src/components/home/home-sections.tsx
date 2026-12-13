import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Gift,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { siteConfig } from '@/config/site';
import { ProductCard } from '@/components/products/product-card';
import { GsapReveal } from '@/components/home/gsap-reveal';
import type { CategoryRecord, Locale, ProductRecord } from '@/types/domain';

interface HomeSectionsProps {
  categories: CategoryRecord[];
  featuredProducts: ProductRecord[];
}

export function HomeSections({ categories, featuredProducts }: HomeSectionsProps) {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  const values = [
    { key: 'heritage', num: '01', icon: Award },
    { key: 'smallBatch', num: '02', icon: Sparkles },
    { key: 'transparent', num: '03', icon: ShieldCheck },
    { key: 'gifting', num: '04', icon: Gift },
  ] as const;

  const craftPoints = t.raw('craftsmanship.points') as string[];

  return (
    <>
      <section className="collection" aria-labelledby="collections">
        <div className="collection-title">
          <h2 id="collections">{t('categories.heading')}</h2>
          <Link href="/shop">
            {t('categories.viewAll')} <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="collection-grid">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/shop?category=${cat.slug}`}>
              <div>
                <Image
                  src={cat.image_url || '/images/placeholders/sweets.webp'}
                  alt=""
                  fill
                  sizes="(max-width: 740px) 30vw, 165px"
                  className="object-cover"
                />
              </div>
              <h3>{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>
      {/* 7. Featured & Bestselling Products */}
      <section className="border-border-warm bg-ivory-warm/45 border-y py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-border-warm flex flex-wrap items-end justify-between gap-4 border-b pb-6">
            <div>
              <p className="text-terracotta text-xs font-semibold tracking-[0.2em] uppercase">
                {t('products.eyebrow')}
              </p>
              <h2 className="text-section-display font-display text-cocoa mt-2 font-semibold">
                {t('products.heading')}
              </h2>
            </div>
            <Link
              href="/shop"
              className="border-cocoa text-cocoa hover:border-terracotta hover:text-terracotta inline-flex items-center gap-1 border-b pb-0.5 text-sm font-semibold transition-colors"
            >
              <span>{t('categories.viewAll')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <GsapReveal className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </GsapReveal>
        </div>
      </section>

      {/* 5. Brand Values & Trust Indicators */}
      <section className="border-border-warm bg-ivory-warm/55 border-b py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">{t('values.heading')}</h2>
          <GsapReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ key, num, icon: Icon }) => (
              <div
                key={key}
                className="border-border-warm hover:border-gold flex flex-col justify-between border-l px-5 py-2 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="text-terracotta h-5 w-5" aria-hidden="true" />
                    <span className="font-display text-gold text-sm font-semibold">{num}</span>
                  </div>
                  <h3 className="font-display text-cocoa mt-4 text-lg font-semibold">
                    {t(`values.items.${key}.title`)}
                  </h3>
                  <p className="text-cocoa-muted mt-2 text-sm leading-relaxed">
                    {t(`values.items.${key}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </GsapReveal>
        </div>
      </section>

      {/* 8. Ingredient & Craftsmanship Storytelling */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <GsapReveal className="lg:col-span-6">
            <p className="text-olive text-xs font-semibold tracking-[0.2em] uppercase">
              {t('craftsmanship.eyebrow')}
            </p>
            <h2 className="text-section-display font-display text-cocoa mt-2 font-semibold">
              {t('craftsmanship.heading')}
            </h2>
            <p className="text-cocoa-muted mt-4 max-w-xl text-base leading-relaxed">
              {t('craftsmanship.body')}
            </p>
            <ul className="border-border-warm mt-6 space-y-3 border-t pt-6">
              {craftPoints.map((point) => (
                <li key={point} className="text-cocoa flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="text-olive mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </GsapReveal>

          <GsapReveal delay={0.1} className="lg:col-span-6">
            <div className="border-border-warm border bg-white p-3">
              <div className="bg-ivory-warm relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/placeholders/spices.webp"
                  alt={t('craftsmanship.heading')}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* 9. Brand Story */}
      <section id="our-story" className="border-gold/30 bg-cocoa text-ivory border-y py-14">
        <div className="heritage">
          <Image
            src="/images/brand/mayani.webp"
            width={1672}
            height={941}
            alt={t('hero.streetAlt')}
          />
          <GsapReveal className="px-5 text-center sm:px-6">
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">
              {t('story.eyebrow')}
            </p>
            <h2 className="text-section-display font-display text-ivory mt-3 font-semibold">
              {t('story.heading')}
            </h2>
            <p className="text-ivory/85 mx-auto mt-6 max-w-3xl text-base leading-relaxed">
              {t('story.body')}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {siteConfig.heritageOperations[locale].map((op) => (
                <span
                  key={op}
                  className="border-gold/40 bg-ivory/5 text-gold border px-4 py-2 text-xs font-medium"
                >
                  {op}
                </span>
              ))}
            </div>

            <p className="text-ivory/65 mt-6 text-xs">{t('story.secondaryNote')}</p>
          </GsapReveal>
        </div>
      </section>

      {/* 10. Festive Gifting & Premium Hampers */}
      <section id="festive-gifting" className="py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <GsapReveal className="order-2 lg:order-1 lg:col-span-5">
            <div className="border-gold/45 bg-cocoa border p-3">
              <div className="bg-cocoa relative aspect-square overflow-hidden">
                <Image
                  src="/images/placeholders/gift-hampers.webp"
                  alt={t('gifting.heading')}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </GsapReveal>

          <GsapReveal delay={0.1} className="order-1 lg:order-2 lg:col-span-7">
            <p className="text-terracotta text-xs font-semibold tracking-[0.2em] uppercase">
              {t('gifting.eyebrow')}
            </p>
            <h2 className="text-section-display font-display text-cocoa mt-2 font-semibold">
              {t('gifting.heading')}
            </h2>
            <p className="text-cocoa-muted mt-4 max-w-xl text-base leading-relaxed">
              {t('gifting.body')}
            </p>
            <div className="mt-8">
              <Link
                href="/shop?category=gift-hampers"
                className="bg-terracotta text-ivory hover:bg-terracotta-dark inline-flex min-h-12 items-center px-7 py-3 text-sm font-semibold transition-colors"
              >
                {t('gifting.cta')}
              </Link>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* 11. Regional Identity & Heritage + 12. Business Location & Contact + 13. Social */}
      <section id="contact" className="border-border-warm bg-ivory-warm/65 border-t py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <GsapReveal className="lg:col-span-6">
            <p className="text-olive text-xs font-semibold tracking-[0.2em] uppercase">
              {t('regional.eyebrow')}
            </p>
            <h2 className="text-section-display font-display text-cocoa mt-2 font-semibold">
              {t('regional.heading')}
            </h2>
            <p className="text-cocoa-muted mt-4 max-w-xl text-base leading-relaxed">
              {t('regional.body')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteConfig.regionalSeo.primary.map((place) => (
                <span
                  key={place}
                  className="border-olive/35 bg-ivory text-olive border px-3 py-1 text-xs font-medium"
                >
                  {place}
                </span>
              ))}
            </div>
          </GsapReveal>

          <GsapReveal delay={0.1} className="border-border-warm border bg-white p-8 lg:col-span-6">
            <p className="text-terracotta text-xs font-semibold tracking-[0.2em] uppercase">
              {t('contact.eyebrow')}
            </p>
            <h3 className="font-display text-cocoa mt-2 text-2xl font-semibold">
              {t('contact.heading')}
            </h3>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="text-terracotta mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-cocoa font-semibold">{t('contact.addressLabel')}</dt>
                  <dd className="text-cocoa-muted">{siteConfig.location[locale]}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="text-terracotta mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-cocoa font-semibold">{t('contact.phoneLabel')}</dt>
                  <dd>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-cocoa-muted hover:text-terracotta transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="border-border-warm mt-6 flex flex-wrap gap-3 border-t pt-6">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-cocoa text-cocoa hover:bg-cocoa hover:text-ivory border px-4 py-2 text-xs font-semibold transition-colors"
              >
                {t('contact.instagram')} ({siteConfig.contact.instagramHandle})
              </a>
              <a
                href={siteConfig.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-cocoa text-cocoa hover:bg-cocoa hover:text-ivory border px-4 py-2 text-xs font-semibold transition-colors"
              >
                {t('contact.youtube')}
              </a>
            </div>
          </GsapReveal>
        </div>
      </section>
    </>
  );
}
