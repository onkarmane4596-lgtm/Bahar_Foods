import { z } from 'zod';

export const localeSchema = z.enum(['mr', 'en']);

export const signInSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const signUpSchema = signInSchema.extend({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(120),
  preferredLocale: localeSchema.default('mr'),
});

export const productStatusSchema = z.enum(['draft', 'published', 'archived']);
export const dietaryTypeSchema = z.enum(['veg', 'jain', 'vegan']);

export const mediaUploadValidationSchema = z.object({
  mimeType: z.enum(['image/webp', 'image/jpeg', 'image/png', 'image/avif']),
  byteSize: z.number().int().positive().max(5 * 1024 * 1024, 'File must be under 5 MB'),
});

export const addToCartSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  slug: z.string().min(1),
  nameMr: z.string().min(1),
  nameEn: z.string().min(1),
  variantLabelMr: z.string().min(1),
  variantLabelEn: z.string().min(1),
  pricePaise: z.number().int().nonnegative(),
  quantity: z.number().int().min(1).max(50),
  imageUrl: z.string().nullable(),
});
