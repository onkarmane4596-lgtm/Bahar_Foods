import type { Locale } from '@/types/domain';

/**
 * Formats an integer minor-unit amount (paise) into Indian Rupees without floating-point arithmetic.
 * Example: 22000 -> "₹220" (or "₹220.50" when paise % 100 !== 0).
 */
export function formatInrFromPaise(paise: number, locale: Locale = 'mr'): string {
  if (!Number.isInteger(paise) || paise < 0) {
    throw new RangeError(`Invalid paise amount: ${paise}`);
  }

  const rupees = Math.floor(paise / 100);
  const remainder = paise % 100;
  const intlLocale = locale === 'mr' ? 'mr-IN' : 'en-IN';

  const formattedRupees = new Intl.NumberFormat(intlLocale, {
    maximumFractionDigits: 0,
  }).format(rupees);

  if (remainder === 0) {
    return `₹${formattedRupees}`;
  }

  const paddedPaise = String(remainder).padStart(2, '0');
  return `₹${formattedRupees}.${paddedPaise}`;
}

/**
 * Computes percentage discount using integer arithmetic only.
 */
export function calculateDiscountPercent(pricePaise: number, compareAtPaise: number | null): number {
  if (!compareAtPaise || compareAtPaise <= pricePaise || compareAtPaise <= 0) {
    return 0;
  }
  return Math.round(((compareAtPaise - pricePaise) * 100) / compareAtPaise);
}
