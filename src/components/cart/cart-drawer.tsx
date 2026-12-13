'use client';

import { useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';
import { formatInrFromPaise } from '@/lib/utilities/money';
import type { Locale } from '@/types/domain';

export function CartDrawer() {
  const t = useTranslations('cart');
  const locale = useLocale() as Locale;
  const { items, isOpen, setOpen, updateQuantity, removeItem } = useCartStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const subtotalPaise = items.reduce((sum, item) => sum + item.pricePaise * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="cart-drawer-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        // Light-dismiss fallback when clicking backdrop outside dialog panel
        const dialog = dialogRef.current;
        if (!dialog) return;
        const rect = dialog.getBoundingClientRect();
        const clickedOutside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (clickedOutside) {
          setOpen(false);
        }
      }}
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md border-l border-border-warm bg-ivory p-0 text-cocoa shadow-2xl open:flex open:flex-col"
    >
      <div className="flex items-center justify-between border-b border-border-warm px-6 py-4">
        <div className="flex items-center gap-2.5">
          <ShoppingBag className="h-4 w-4 text-terracotta" aria-hidden="true" />
          <h2 id="cart-drawer-title" className="font-display text-xl font-semibold text-cocoa">
            {t('title')}
          </h2>
          {totalCount > 0 ? (
            <span className="border border-border-warm bg-ivory-warm px-2 py-0.5 text-xs font-semibold tabular-nums text-cocoa">
              {totalCount}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="p-1.5 text-cocoa-muted transition-colors hover:text-cocoa"
          aria-label={t('close')}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center py-12 text-center">
            <ShoppingBag className="h-8 w-8 text-gold/70" aria-hidden="true" />
            <p className="mt-3 text-sm text-cocoa-muted">{t('empty')}</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {items.map((item) => (
              <li
                key={item.variantId}
                className="flex items-start justify-between gap-4 border-b border-border-warm pb-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-cocoa">
                    {locale === 'mr' ? item.nameMr : item.nameEn}
                  </p>
                  <p className="mt-0.5 text-xs text-cocoa-muted">
                    {locale === 'mr' ? item.variantLabelMr : item.variantLabelEn}
                  </p>
                  <p className="mt-1 text-sm font-semibold tabular-nums text-terracotta">
                    {formatInrFromPaise(item.pricePaise * item.quantity, locale)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                    className="border border-border-warm p-1.5 text-cocoa transition-colors hover:border-terracotta"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-6 text-center text-sm font-medium tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                    className="border border-border-warm p-1.5 text-cocoa transition-colors hover:border-terracotta"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.variantId)}
                    className="ml-1 p-1.5 text-cocoa-muted transition-colors hover:text-terracotta"
                    aria-label={t('remove')}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="border-t border-border-warm bg-ivory-warm/70 px-6 py-5">
        <div className="flex items-center justify-between text-base font-semibold text-cocoa">
          <span>{t('subtotal')}</span>
          <span className="tabular-nums">{formatInrFromPaise(subtotalPaise, locale)}</span>
        </div>
        <p className="mt-3 border border-gold/40 bg-ivory px-3 py-2 text-xs text-cocoa-muted">
          {t('checkoutNotice')}
        </p>
      </div>
    </dialog>
  );
}
