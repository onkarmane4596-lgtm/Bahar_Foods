'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Check, Plus } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useCartStore } from '@/stores/cart-store';
import { calculateDiscountPercent, formatInrFromPaise } from '@/lib/utilities/money';
import type { Locale, ProductRecord } from '@/types/domain';

interface ProductCardProps {
  product: ProductRecord;
}

export function ProductCard({ product }: ProductCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('products');
  const addItem = useCartStore((s) => s.addItem);
  const [justAdded, setJustAdded] = useState(false);

  const defaultVariant =
    product.variants.find((v) => v.is_default) ?? product.variants[0] ?? null;
  const discount = defaultVariant
    ? calculateDiscountPercent(defaultVariant.price_paise, defaultVariant.compare_at_paise)
    : 0;

  function handleAddToBag() {
    if (!defaultVariant) return;
    addItem({
      productId: product.id,
      variantId: defaultVariant.id,
      slug: product.slug,
      nameMr: product.name,
      nameEn: product.name,
      variantLabelMr: defaultVariant.label_mr,
      variantLabelEn: defaultVariant.label_en,
      pricePaise: defaultVariant.price_paise,
      imageUrl: product.cover_image_url,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <article className="group flex flex-col border border-border-warm bg-white transition-colors hover:border-gold">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-ivory-warm"
      >
        <Image
          src={product.cover_image_url || '/images/placeholders/sweets.svg'}
          alt={product.name}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.is_sample ? (
          <span className="absolute top-3 left-3 border border-gold/50 bg-ivory/95 px-2.5 py-1 text-[0.7rem] font-semibold tracking-wider text-cocoa uppercase">
            {t('sampleBadge')}
          </span>
        ) : null}
        {discount > 0 ? (
          <span className="absolute top-3 right-3 bg-terracotta px-2 py-0.5 text-[0.7rem] font-semibold text-ivory">
            -{discount}%
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {product.category_name ? (
            <p className="text-[0.7rem] font-semibold tracking-widest text-olive uppercase">
              {product.category_name}
            </p>
          ) : null}
          <h3 className="font-display mt-1.5 text-xl font-semibold text-cocoa">
            <Link href={`/product/${product.slug}`} className="transition-colors hover:text-terracotta">
              {product.name}
            </Link>
          </h3>
          {product.short_description ? (
            <p className="mt-2 line-clamp-2 text-sm text-cocoa-muted">{product.short_description}</p>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-4">
          {defaultVariant ? (
            <div>
              <p className="text-base font-bold tabular-nums text-cocoa">
                {formatInrFromPaise(defaultVariant.price_paise, locale)}
              </p>
              <p className="text-xs text-cocoa-muted">
                {locale === 'mr' ? defaultVariant.label_mr : defaultVariant.label_en}
              </p>
            </div>
          ) : (
            <span className="text-xs text-cocoa-muted">—</span>
          )}

          {defaultVariant ? (
            <button
              type="button"
              onClick={handleAddToBag}
              className={`inline-flex min-h-9 items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold transition-colors ${
                justAdded
                  ? 'border-olive bg-olive text-ivory'
                  : 'border-cocoa bg-cocoa text-ivory hover:border-terracotta hover:bg-terracotta'
              }`}
            >
              {justAdded ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{t('addToCart')}</span>
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
