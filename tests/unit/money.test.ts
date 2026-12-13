import { describe, expect, it } from 'vitest';
import { calculateDiscountPercent, formatInrFromPaise } from '@/lib/utilities/money';

describe('formatInrFromPaise', () => {
  it('formats whole rupee amounts without decimal places', () => {
    expect(formatInrFromPaise(22000, 'en')).toBe('₹220');
    expect(formatInrFromPaise(95000, 'mr')).toBe('₹९५०');
  });

  it('formats fractional rupee amounts with two decimal places', () => {
    expect(formatInrFromPaise(22050, 'en')).toBe('₹220.50');
    expect(formatInrFromPaise(105, 'en')).toBe('₹1.05');
  });

  it('throws on negative or non-integer paise', () => {
    expect(() => formatInrFromPaise(-100)).toThrow(RangeError);
    expect(() => formatInrFromPaise(12.5)).toThrow(RangeError);
  });
});

describe('calculateDiscountPercent', () => {
  it('computes integer discount percentage accurately', () => {
    expect(calculateDiscountPercent(22000, 25000)).toBe(12);
    expect(calculateDiscountPercent(25000, 25000)).toBe(0);
    expect(calculateDiscountPercent(25000, null)).toBe(0);
  });
});
