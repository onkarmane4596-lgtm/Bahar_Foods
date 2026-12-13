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
      {/* 5. Brand Values & Trust Indicators */}
      <section className="border-b border-border-warm bg-ivory-warm/55 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">{t('values.heading')}</h2>
          <GsapReveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ key, num, icon: Icon }) => (
              <div
                key={key}
                className="flex flex-col justify-between border border-border-warm bg-ivory p-6 transition-colors hover:border-gold"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-terracotta" aria-hidden="true" />
                    <span className="font-display text-sm font-semibold text-gold">{num}</span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-semibold text-cocoa">
                    {t(`values.items.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cocoa-muted">
                    {t(`values.items.${key}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </GsapReveal>
        </div>
      </section>

      {/* 6. Product Category Showcase */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-warm pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
                {t('categories.eyebrow')}
              </p>
              <h2 className="text-section-display font-display mt-2 font-semibold text-cocoa">
                {t('categories.heading')}
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 border-b border-cocoa pb-0.5 text-sm font-semibold text-cocoa transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <span>{t('categories.viewAll')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <GsapReveal className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, idx) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className="group flex items-center gap-5 border border-border-warm bg-white p-5 transition-colors hover:border-terracotta"
              >
                <div className="relative h-22 w-22 shrink-0 overflow-hidden border border-border-warm bg-ivory-warm">
                  <Image
                    src={cat.image_url || '/images/placeholders/sweets.svg'}
                    alt={cat.name}
                    fill
                    loading="lazy"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="88px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[0.68rem] font-semibold tracking-widest text-gold uppercase">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display mt-0.5 text-xl font-semibold text-cocoa transition-colors group-hover:text-terracotta">
                    {cat.name}
                  </h3>
                  {cat.description ? (
                    <p className="mt-1 line-clamp-2 text-xs text-cocoa-muted">{cat.description}</p>
                  ) : null}
                </div>
              </Link>
            ))}
          </GsapReveal>
        </div>
      </section>

      {/* 7. Featured & Bestselling Products */}
      <section className="border-y border-border-warm bg-ivory-warm/45 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-warm pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
                {t('products.eyebrow')}
              </p>
              <h2 className="text-section-display font-display mt-2 font-semibold text-cocoa">
                {t('products.heading')}
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1 border-b border-cocoa pb-0.5 text-sm font-semibold text-cocoa transition-colors hover:border-terracotta hover:text-terracotta"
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

      {/* 8. Ingredient & Craftsmanship Storytelling */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <GsapReveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
              {t('craftsmanship.eyebrow')}
            </p>
            <h2 className="text-section-display font-display mt-2 font-semibold text-cocoa">
              {t('craftsmanship.heading')}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cocoa-muted">
              {t('craftsmanship.body')}
            </p>
            <ul className="mt-6 space-y-3 border-t border-border-warm pt-6">
              {craftPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-cocoa">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </GsapReveal>

          <GsapReveal delay={0.1} className="lg:col-span-6">
            <div className="border border-border-warm bg-white p-3">
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory-warm">
                <Image
                  src="/images/placeholders/namkeen.svg"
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
      <section id="our-story" className="border-y border-gold/30 bg-cocoa py-18 text-ivory sm:py-24">
        <GsapReveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            {t('story.eyebrow')}
          </p>
          <h2 className="text-section-display font-display mt-3 font-semibold text-ivory">
            {t('story.heading')}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-ivory/85">
            {t('story.body')}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {siteConfig.heritageOperations[locale].map((op) => (
              <span
                key={op}
                className="border border-gold/40 bg-ivory/5 px-4 py-2 text-xs font-medium text-gold"
              >
                {op}
              </span>
            ))}
          </div>

          <p className="mt-6 text-xs text-ivory/65">{t('story.secondaryNote')}</p>
        </GsapReveal>
      </section>

      {/* 10. Festive Gifting & Premium Hampers */}
      <section id="festive-gifting" className="py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <GsapReveal className="order-2 lg:order-1 lg:col-span-5">
            <div className="border border-gold/45 bg-cocoa p-3">
              <div className="relative aspect-square overflow-hidden bg-cocoa">
                <Image
                  src="/images/placeholders/gift-hampers.svg"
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
            <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
              {t('gifting.eyebrow')}
            </p>
            <h2 className="text-section-display font-display mt-2 font-semibold text-cocoa">
              {t('gifting.heading')}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cocoa-muted">
              {t('gifting.body')}
            </p>
            <div className="mt-8">
              <Link
                href="/shop?category=gift-hampers"
                className="inline-flex min-h-12 items-center bg-terracotta px-7 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-terracotta-dark"
              >
                {t('gifting.cta')}
              </Link>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* 11. Regional Identity & Heritage + 12. Business Location & Contact + 13. Social */}
      <section id="contact" className="border-t border-border-warm bg-ivory-warm/65 py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <GsapReveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-olive uppercase">
              {t('regional.eyebrow')}
            </p>
            <h2 className="text-section-display font-display mt-2 font-semibold text-cocoa">
              {t('regional.heading')}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cocoa-muted">
              {t('regional.body')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteConfig.regionalSeo.primary.map((place) => (
                <span
                  key={place}
                  className="border border-olive/35 bg-ivory px-3 py-1 text-xs font-medium text-olive"
                >
                  {place}
                </span>
              ))}
            </div>
          </GsapReveal>

          <GsapReveal delay={0.1} className="border border-border-warm bg-white p-8 lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
              {t('contact.eyebrow')}
            </p>
            <h3 className="font-display mt-2 text-2xl font-semibold text-cocoa">
              {t('contact.heading')}
            </h3>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-cocoa">{t('contact.addressLabel')}</dt>
                  <dd className="text-cocoa-muted">{siteConfig.location[locale]}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-cocoa">{t('contact.phoneLabel')}</dt>
                  <dd>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-cocoa-muted transition-colors hover:text-terracotta"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-border-warm pt-6">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-cocoa px-4 py-2 text-xs font-semibold text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
              >
                {t('contact.instagram')} ({siteConfig.contact.instagramHandle})
              </a>
              <a
                href={siteConfig.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-cocoa px-4 py-2 text-xs font-semibold text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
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
