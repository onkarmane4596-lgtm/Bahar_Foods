'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Gift, Play, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { formatInrFromPaise } from '@/lib/utilities/money';
import type { Locale, ProductRecord } from '@/types/domain';
import './showcase.css';

function ShopVisit({ onEnter }: { onEnter?: () => void }) {
  const t = useTranslations('hero');
  const [ready, setReady] = useState(false);
  return (
    <div className="visit" data-ready={ready}>
      <div className="street">
        <Image
          src="/images/brand/mayani.webp"
          alt={t('streetAlt')}
          fill
          unoptimized
          onLoad={() => setReady(true)}
          loading="eager"
        />
        <div className="door" aria-hidden="true">
          <div className="shutter">
            <span lang="mr">बहार</span>
          </div>
        </div>
      </div>
      <div className="visit-footer">
        <div>
          <p className="kicker">{t('location')}</p>
          <h2 className="font-display">{t('welcome')}</h2>
        </div>
        {onEnter ? (
          <button className="order-link" onClick={onEnter}>
            <Gift size={18} />
            {t('unwrap')}
          </button>
        ) : (
          <Link href="/shop" className="order-link">
            {t('primaryCta')}
          </Link>
        )}
      </div>
    </div>
  );
}

function TastingBox({ products, close }: { products: ProductRecord[]; close: () => void }) {
  const [index, setIndex] = useState(0);
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const product = products[index] ?? products[0];
  if (!product)
    return (
      <Link className="order-link" href="/shop" onClick={close}>
        {t('nav.shop')}
      </Link>
    );
  const variant = product.variants.find((item) => item.is_default) ?? product.variants[0];
  return (
    <div className="tasting">
      <div className="paper" aria-hidden="true">
        <span className="seal">
          <Image src="/images/brand/bahar.png" alt="" width={105} height={110} unoptimized />
        </span>
        <i />
        <i />
      </div>
      <div className="plate" key={product.id}>
        <Image
          src={product.cover_image_url || '/images/placeholders/sweets.svg'}
          alt={product.name}
          fill
          sizes="(min-width: 760px) 430px, 68vw"
          loading="eager"
          className="object-cover"
        />
      </div>
      <div className="tasting-copy">
        <div aria-live="polite" aria-atomic="true">
          <p className="kicker">
            {product.is_sample ? t('products.sampleBadge') : product.category_name} · {index + 1} /{' '}
            {products.length}
          </p>
          <h2 className="font-display">{product.name.replace(/\s*\((Sample|नमुना)\)$/, '')}</h2>
          <p className="tasting-summary">{product.short_description}</p>
          {variant && (
            <p className="pack">
              {formatInrFromPaise(variant.price_paise, locale)} ·{' '}
              {locale === 'mr' ? variant.label_mr : variant.label_en}
            </p>
          )}
        </div>
        <div className="tasting-actions">
          <Link className="order-link" href={`/product/${product.slug}`} onClick={close}>
            {t('products.viewDetails')} <ArrowUpRight size={18} />
          </Link>
          {products.length > 1 && (
            <>
              <button
                className="round"
                aria-label={t('hero.previous')}
                onClick={() => setIndex((index + products.length - 1) % products.length)}
              >
                <ArrowLeft size={19} />
              </button>
              <button
                className="round"
                aria-label={t('hero.next')}
                onClick={() => setIndex((index + 1) % products.length)}
              >
                <ArrowRight size={19} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ featuredProducts }: { featuredProducts: ProductRecord[] }) {
  const t = useTranslations('hero');
  const dialog = useRef<HTMLDialogElement>(null);
  const [scene, setScene] = useState<'street' | 'box' | null>(null);
  function open(next: 'street' | 'box') {
    setScene(next);
    dialog.current?.showModal();
  }
  function close() {
    dialog.current?.close();
  }

  return (
    <section className="bahar-hero">
      <div className="hero-art">
        <Image
          src="/images/brand/mithai.webp"
          alt={t('artAlt')}
          fill
          priority
          sizes="(max-width: 740px) 175vw, 100vw"
        />
        <div aria-hidden="true" className="sparks">
          {Array.from({ length: 18 }, (_, i) => (
            <i
              key={i}
              style={{ left: 49 + ((i * 17) % 47) + '%', animationDelay: i * 0.16 + 's' }}
            />
          ))}
        </div>
      </div>
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="kicker">{t('location')}</p>
          <h1>
            {t('lineOne')} <em>{t('lineTwo')}</em>
          </h1>
          <p className="hero-description">{t('subtitle')}</p>
          <div className="hero-actions">
            <Link className="order-link" href="/shop">
              {t('primaryCta')}
              <ArrowRight size={18} />
            </Link>
            <button className="visit-link" onClick={() => open('street')}>
              <span className="round">
                <Play fill="currentColor" size={14} />
              </span>
              {t('visit')}
            </button>
          </div>
        </div>
      </div>
      {featuredProducts.length > 0 && (
        <button onClick={() => open('box')} className="box-hotspot">
          <Gift size={17} />
          {t('unwrap')}
          <ArrowUpRight size={16} />
        </button>
      )}
      <dialog
        ref={dialog}
        className="bahar-tour"
        aria-label={t('visit')}
        onClose={() => setScene(null)}
      >
        <button className="round close-tour" onClick={close} aria-label={t('close')}>
          <X size={20} />
        </button>
        {scene === 'street' && (
          <ShopVisit onEnter={featuredProducts.length ? () => setScene('box') : undefined} />
        )}
        {scene === 'box' && <TastingBox products={featuredProducts} close={close} />}
      </dialog>
    </section>
  );
}
