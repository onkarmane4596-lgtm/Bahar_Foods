'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';
import { formatInrFromPaise } from '@/lib/utilities/money';
import type { Locale, ProductRecord } from '@/types/domain';

export function ProductDetailActions({ product }: { product: ProductRecord }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('products');
  const addItem = useCartStore((s) => s.addItem);

  const defaultVariant =
    product.variants.find((v) => v.is_default) ?? product.variants[0] ?? null;
  const [selectedId, setSelectedId] = useState<string>(defaultVariant?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant =
    product.variants.find((v) => v.id === selectedId) ?? defaultVariant;

  if (!activeVariant) {
    return null;
  }

  function handleAdd() {
    if (!activeVariant) return;
    addItem(
      {
        productId: product.id,
        variantId: activeVariant.id,
        slug: product.slug,
        nameMr: product.name,
        nameEn: product.name,
        variantLabelMr: activeVariant.label_mr,
        variantLabelEn: activeVariant.label_en,
        pricePaise: activeVariant.price_paise,
        imageUrl: product.cover_image_url,
      },
      quantity,
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="mt-6 space-y-5">
      <div>
        <p className="text-xs font-semibold tracking-widest text-cocoa-muted uppercase">
          {locale === 'mr' ? 'पॅक आकार निवडा' : 'Select Pack Size'}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {product.variants.map((variant) => {
            const isSelected = variant.id === activeVariant.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedId(variant.id)}
                className={`min-h-10 border px-4 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'border-terracotta bg-terracotta text-ivory'
                    : 'border-border-warm bg-white text-cocoa hover:border-cocoa'
                }`}
              >
                {locale === 'mr' ? variant.label_mr : variant.label_en}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-bold tabular-nums text-cocoa">
          {formatInrFromPaise(activeVariant.price_paise * quantity, locale)}
        </span>
        {activeVariant.compare_at_paise &&
        activeVariant.compare_at_paise > activeVariant.price_paise ? (
          <span className="text-sm tabular-nums text-cocoa-muted line-through">
            {formatInrFromPaise(activeVariant.compare_at_paise * quantity, locale)}
          </span>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center border border-border-warm bg-white">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="min-h-12 px-3.5 text-cocoa hover:text-terracotta"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-8 text-center text-sm font-semibold tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            className="min-h-12 px-3.5 text-cocoa hover:text-terracotta"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-ivory transition-colors sm:flex-none ${
            justAdded ? 'bg-olive' : 'bg-cocoa hover:bg-terracotta'
          }`}
        >
          {justAdded ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{t('addToCart')}</span>
        </button>
      </div>
    </div>
  );
}
