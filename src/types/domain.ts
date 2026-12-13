export type Locale = 'mr' | 'en';

export type RoleCode = 'customer' | 'store_admin' | 'super_admin';

export type ProductStatus = 'draft' | 'published' | 'archived';

export type DietaryType = 'veg' | 'jain' | 'vegan';

export interface BrandProfile {
  name_en: string;
  name_mr: string;
  tagline_mr: string;
  phone: string;
  instagram: string;
  youtube: string;
  address_en: string;
  address_mr: string;
}

export interface CategoryRecord {
  id: string;
  slug: string;
  display_order: number;
  is_published: boolean;
  name: string;
  description: string | null;
  image_url: string | null;
}

export interface ProductVariantRecord {
  id: string;
  product_id: string;
  sku: string;
  label_mr: string;
  label_en: string;
  weight_grams: number | null;
  price_paise: number;
  compare_at_paise: number | null;
  stock_quantity: number;
  is_default: boolean;
  is_active: boolean;
}

export interface ProductRecord {
  id: string;
  category_id: string | null;
  category_slug: string | null;
  category_name: string | null;
  slug: string;
  sku_prefix: string | null;
  status: ProductStatus;
  is_featured: boolean;
  is_bestseller: boolean;
  is_sample: boolean;
  dietary_type: DietaryType;
  shelf_life_days: number | null;
  name: string;
  short_description: string | null;
  description: string | null;
  ingredients: string | null;
  allergens: string | null;
  storage_instructions: string | null;
  seo_title: string | null;
  seo_description: string | null;
  cover_image_url: string | null;
  variants: ProductVariantRecord[];
}

export interface BannerRecord {
  id: string;
  placement: 'announcement' | 'hero' | 'festive' | 'secondary';
  title_mr: string;
  title_en: string;
  subtitle_mr: string | null;
  subtitle_en: string | null;
  cta_label_mr: string | null;
  cta_label_en: string | null;
  cta_href: string | null;
  is_published: boolean;
}
