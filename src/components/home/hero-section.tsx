'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/types/domain';

export function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale() as Locale;

  return (
    <section className="relative overflow-hidden border-b border-gold/25 bg-cocoa text-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-22 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 border border-gold/35 bg-ivory/5 px-3.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.18em] text-gold uppercase">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('eyebrow')}</span>
          </div>

          <h1 className="text-hero-display font-display mt-5 font-semibold text-ivory">
            {t('headline')}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {t('subtitle')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex min-h-12 items-center gap-2 bg-terracotta px-7 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-terracotta-dark"
            >
              <span>{t('primaryCta')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#our-story"
              className="inline-flex min-h-12 items-center border border-gold/50 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              {t('secondaryCta')}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-ivory/15 pt-5 text-xs text-ivory/70">
            <span>{locale === 'mr' ? 'द बहार फूड्स • मायणी' : 'The Bahar Foods • Mayani'}</span>
            <span aria-hidden="true" className="text-gold/50">
              •
            </span>
            <span>{t('provisionalNote')}</span>
          </div>
        </motion.div>

        <div className="lg:col-span-5">
          <div className="relative border border-gold/40 p-2.5">
            <div className="relative aspect-[4/3] overflow-hidden bg-cocoa">
              <Image
                src="/images/placeholders/hero-mithai.svg"
                alt={t('headline')}
                fill
                priority
                fetchPriority="high"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-gold/25 pt-2 text-[0.7rem] tracking-widest text-gold uppercase">
              <span>{locale === 'mr' ? 'चव अशी, जी जिभेवर रेंगाळेल!' : 'Authentic Taste'}</span>
              <span>Satara, IN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
