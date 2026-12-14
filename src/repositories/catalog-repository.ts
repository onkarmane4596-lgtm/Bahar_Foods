import { createClient } from '@/lib/supabase/server';
import type { CategoryRecord, Locale, ProductRecord } from '@/types/domain';

const previewCategories = new Set(['sweets', 'namkeen', 'farsan', 'bakery', 'dry-fruits', 'gift-hampers']);

function categoryArt(slug: string | undefined, preview: boolean) {
  const category = slug && previewCategories.has(slug) ? slug : 'sweets';
  return `/images/placeholders/${category}.${preview ? 'webp' : 'svg'}`;
}

const SAMPLE_CATEGORIES: Record<Locale, CategoryRecord[]> = {
  mr: [
    {
      id: '11111111-1111-4111-8111-111111111101',
      slug: 'sweets',
      display_order: 1,
      is_published: true,
      name: 'पारंपरिक मिठाई',
      description: 'सण-उत्सव आणि खास प्रसंगांसाठी अस्सल पारंपरिक गोड पदार्थ.',
      image_url: '/images/placeholders/sweets.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111102',
      slug: 'namkeen',
      display_order: 2,
      is_published: true,
      name: 'खमंग नमकीन',
      description: 'चहासोबत किंवा प्रवासात आस्वाद घेण्यासाठी कुरकुरीत आणि चविष्ट नमकीन.',
      image_url: '/images/placeholders/namkeen.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111103',
      slug: 'farsan',
      display_order: 3,
      is_published: true,
      name: 'ताजे फरसाण',
      description: 'रोजच्या नाश्त्यासाठी आणि पाहुणचारासाठी खमंग फरसाण.',
      image_url: '/images/placeholders/farsan.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111104',
      slug: 'bakery',
      display_order: 4,
      is_published: true,
      name: 'बेकरी उत्पादने',
      description: 'बटर बिस्किटे, नानकटाई आणि ताजी बेकरी उत्पादने.',
      image_url: '/images/placeholders/bakery.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111105',
      slug: 'dry-fruits',
      display_order: 5,
      is_published: true,
      name: 'सुकामेवा',
      description: 'निवडक काजू, बदाम, पिस्ता आणि प्रीमियम सुकामेवा.',
      image_url: '/images/placeholders/dry-fruits.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111106',
      slug: 'gift-hampers',
      display_order: 6,
      is_published: true,
      name: 'सणासुदीचे गिफ्ट हॅम्पर्स',
      description: 'दिवाळी, लग्नसराई आणि खास भेटवस्तूंसाठी आकर्षक गिफ्ट बॉक्सेस.',
      image_url: '/images/placeholders/gift-hampers.webp',
    },
  ],
  en: [
    {
      id: '11111111-1111-4111-8111-111111111101',
      slug: 'sweets',
      display_order: 1,
      is_published: true,
      name: 'Traditional Sweets',
      description: 'Authentic Maharashtrian and Indian mithai crafted for celebrations.',
      image_url: '/images/placeholders/sweets.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111102',
      slug: 'namkeen',
      display_order: 2,
      is_published: true,
      name: 'Artisanal Namkeen',
      description: 'Crisp, savoury snacks seasoned with balanced regional spices.',
      image_url: '/images/placeholders/namkeen.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111103',
      slug: 'farsan',
      display_order: 3,
      is_published: true,
      name: 'Fresh Farsan',
      description: 'Classic Maharashtrian farsan varieties prepared in small batches.',
      image_url: '/images/placeholders/farsan.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111104',
      slug: 'bakery',
      display_order: 4,
      is_published: true,
      name: 'Bakery Delights',
      description: 'Crisp rusks, nankhatai, and heritage bakery favourites.',
      image_url: '/images/placeholders/bakery.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111105',
      slug: 'dry-fruits',
      display_order: 5,
      is_published: true,
      name: 'Select Dry Fruits',
      description: 'Hand-sorted whole nuts and festive dry fruit assortments.',
      image_url: '/images/placeholders/dry-fruits.webp',
    },
    {
      id: '11111111-1111-4111-8111-111111111106',
      slug: 'gift-hampers',
      display_order: 6,
      is_published: true,
      name: 'Festive Gift Hampers',
      description: 'Curated mithai and dry-fruit gift boxes for weddings and festivals.',
      image_url: '/images/placeholders/gift-hampers.webp',
    },
  ],
};

function buildSampleProducts(locale: Locale): ProductRecord[] {
  const isMr = locale === 'mr';
  return [
    {
      id: '22222222-2222-4222-8222-222222222201',
      category_id: '11111111-1111-4111-8111-111111111101',
      category_slug: 'sweets',
      category_name: isMr ? 'पारंपरिक मिठाई' : 'Traditional Sweets',
      slug: 'kesar-pedha-sample',
      sku_prefix: 'BF-KP',
      status: 'published',
      is_featured: true,
      is_bestseller: true,
      is_sample: true,
      dietary_type: 'veg',
      shelf_life_days: 10,
      name: isMr ? 'केशर पेढा (नमुना)' : 'Kesar Pedha (Sample)',
      short_description: isMr
        ? 'मऊसर खवा आणि केशराच्या सुगंधाने सजलेला पारंपरिक पेढा.'
        : 'Rich, slow-simmered khoya pedha finished with aromatic saffron.',
      description: isMr
        ? 'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. अस्सल चव आणि परंपरेचा संगम असलेला केशर पेढा.'
        : 'Sample catalogue item for Phase 01 development. Traditional saffron-infused pedha crafted in small batches.',
      ingredients: isMr
        ? 'दूध, खवा, साखर, वेलची, केशर'
        : 'Milk solids (khoya), sugar, cardamom, saffron',
      allergens: isMr ? 'दूध आणि दुग्धजन्य पदार्थ' : 'Contains milk',
      storage_instructions: isMr
        ? 'हवाबंद डब्यात थंड आणि कोरड्या जागी ठेवा.'
        : 'Store in an airtight container in a cool, dry place.',
      seo_title: null,
      seo_description: null,
      cover_image_url: '/images/placeholders/sweets.webp',
      variants: [
        {
          id: 'v-kp-250',
          product_id: '22222222-2222-4222-8222-222222222201',
          sku: 'BF-KP-250',
          label_mr: '२५० ग्रॅम',
          label_en: '250 g',
          weight_grams: 250,
          price_paise: 22000,
          compare_at_paise: 25000,
          stock_quantity: 25,
          is_default: true,
          is_active: true,
        },
        {
          id: 'v-kp-500',
          product_id: '22222222-2222-4222-8222-222222222201',
          sku: 'BF-KP-500',
          label_mr: '५०० ग्रॅम',
          label_en: '500 g',
          weight_grams: 500,
          price_paise: 42000,
          compare_at_paise: 48000,
          stock_quantity: 18,
          is_default: false,
          is_active: true,
        },
      ],
    },
    {
      id: '22222222-2222-4222-8222-222222222202',
      category_id: '11111111-1111-4111-8111-111111111101',
      category_slug: 'sweets',
      category_name: isMr ? 'पारंपरिक मिठाई' : 'Traditional Sweets',
      slug: 'besan-laddu-sample',
      sku_prefix: 'BF-BL',
      status: 'published',
      is_featured: true,
      is_bestseller: true,
      is_sample: true,
      dietary_type: 'veg',
      shelf_life_days: 30,
      name: isMr ? 'साजूक तुपातील बेसन लाडू (नमुना)' : 'Pure Ghee Besan Laddu (Sample)',
      short_description: isMr
        ? 'मंद आचेवर भाजलेल्या हरभरा डाळीच्या पिठाचे आणि साजूक तुपाचे लाडू.'
        : 'Slow-roasted gram flour laddus bound with aromatic ghee and cardamom.',
      description: isMr
        ? 'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. सण आणि घरोघरी आवडणारा खमंग बेसन लाडू.'
        : 'Sample catalogue item for Phase 01 development. Classic Maharashtrian festive laddu.',
      ingredients: isMr
        ? 'हरभरा डाळीचे पीठ, साजूक तूप, पिठीसाखर, वेलची, काजू'
        : 'Gram flour, clarified butter (ghee), powdered sugar, cardamom, cashew',
      allergens: isMr ? 'दूध (तूप), सुकामेवा (काजू)' : 'Contains milk (ghee) and tree nuts (cashew)',
      storage_instructions: isMr
        ? 'हवाबंद डब्यात खोलीच्या तापमानाला ठेवा.'
        : 'Keep in an airtight jar at room temperature.',
      seo_title: null,
      seo_description: null,
      cover_image_url: '/images/placeholders/laddu.webp',
      variants: [
        {
          id: 'v-bl-250',
          product_id: '22222222-2222-4222-8222-222222222202',
          sku: 'BF-BL-250',
          label_mr: '२५० ग्रॅम',
          label_en: '250 g',
          weight_grams: 250,
          price_paise: 24000,
          compare_at_paise: null,
          stock_quantity: 30,
          is_default: true,
          is_active: true,
        },
        {
          id: 'v-bl-500',
          product_id: '22222222-2222-4222-8222-222222222202',
          sku: 'BF-BL-500',
          label_mr: '५०० ग्रॅम',
          label_en: '500 g',
          weight_grams: 500,
          price_paise: 46000,
          compare_at_paise: 50000,
          stock_quantity: 20,
          is_default: false,
          is_active: true,
        },
      ],
    },
    {
      id: '22222222-2222-4222-8222-222222222203',
      category_id: '11111111-1111-4111-8111-111111111102',
      category_slug: 'namkeen',
      category_name: isMr ? 'खमंग नमकीन' : 'Artisanal Namkeen',
      slug: 'bhajani-chakli-sample',
      sku_prefix: 'BF-BC',
      status: 'published',
      is_featured: true,
      is_bestseller: true,
      is_sample: true,
      dietary_type: 'veg',
      shelf_life_days: 45,
      name: isMr ? 'भाजणीची चकली (नमुना)' : 'Bhajani Chakli (Sample)',
      short_description: isMr
        ? 'पारंपरिक भाजणीच्या पिठापासून बनवलेली कुरकुरीत आणि खमंग चकली.'
        : 'Crisp spiral chakli made from roasted multi-grain Maharashtrian bhajani flour.',
      description: isMr
        ? 'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. चहासोबत किंवा दिवाळीच्या फराळासाठी उत्तम.'
        : 'Sample catalogue item for Phase 01 development. Savoury, crunchy tea-time favourite.',
      ingredients: isMr
        ? 'तांदूळ, चणा डाळ, उडीद डाळ, मूग डाळ, तीळ, ओवा, लाल तिखट, मीठ, खाद्यतेल'
        : 'Rice, bengal gram, urad dal, moong dal, sesame seeds, carom seeds, chilli, salt, edible oil',
      allergens: isMr ? 'तीळ' : 'Contains sesame',
      storage_instructions: isMr
        ? 'हवाबंद डब्यात कोरड्या जागी ठेवा.'
        : 'Store in an airtight container away from moisture.',
      seo_title: null,
      seo_description: null,
      cover_image_url: '/images/placeholders/namkeen.webp',
      variants: [
        {
          id: 'v-bc-250',
          product_id: '22222222-2222-4222-8222-222222222203',
          sku: 'BF-BC-250',
          label_mr: '२५० ग्रॅम',
          label_en: '250 g',
          weight_grams: 250,
          price_paise: 14000,
          compare_at_paise: null,
          stock_quantity: 40,
          is_default: true,
          is_active: true,
        },
        {
          id: 'v-bc-500',
          product_id: '22222222-2222-4222-8222-222222222203',
          sku: 'BF-BC-500',
          label_mr: '५०० ग्रॅम',
          label_en: '500 g',
          weight_grams: 500,
          price_paise: 26000,
          compare_at_paise: 28000,
          stock_quantity: 25,
          is_default: false,
          is_active: true,
        },
      ],
    },
    {
      id: '22222222-2222-4222-8222-222222222204',
      category_id: '11111111-1111-4111-8111-111111111103',
      category_slug: 'farsan',
      category_name: isMr ? 'ताजे फरसाण' : 'Fresh Farsan',
      slug: 'kolhapuri-bhadang-sample',
      sku_prefix: 'BF-KB',
      status: 'published',
      is_featured: true,
      is_bestseller: false,
      is_sample: true,
      dietary_type: 'veg',
      shelf_life_days: 45,
      name: isMr ? 'स्पेशल भडंग (नमुना)' : 'Special Spicy Bhadang (Sample)',
      short_description: isMr
        ? 'लसूण, कढीपत्ता आणि शेंगदाण्याची खमंग फोडणी दिलेला कुरकुरीत भडंग.'
        : 'Light puffed rice tossed with garlic, curry leaves, roasted peanuts, and spices.',
      description: isMr
        ? 'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. सातारा व पश्चिम महाराष्ट्रातील लोकप्रिय चटकदार पदार्थ.'
        : 'Sample catalogue item for Phase 01 development. Western Maharashtra regional favourite.',
      ingredients: isMr
        ? 'मुरमुरे, शेंगदाणे, डाळं, लसूण, कढीपत्ता, हळद, लाल तिखट, मीठ, खाद्यतेल'
        : 'Puffed rice, peanuts, roasted gram, garlic, curry leaves, turmeric, chilli, salt, edible oil',
      allergens: isMr ? 'शेंगदाणे' : 'Contains peanuts',
      storage_instructions: isMr
        ? 'हवाबंद पॅकमध्ये ठेवा.'
        : 'Keep tightly sealed to retain crispness.',
      seo_title: null,
      seo_description: null,
      cover_image_url: '/images/placeholders/farsan.webp',
      variants: [
        {
          id: 'v-kb-250',
          product_id: '22222222-2222-4222-8222-222222222204',
          sku: 'BF-KB-250',
          label_mr: '२५० ग्रॅम',
          label_en: '250 g',
          weight_grams: 250,
          price_paise: 11000,
          compare_at_paise: null,
          stock_quantity: 50,
          is_default: true,
          is_active: true,
        },
      ],
    },
    {
      id: '22222222-2222-4222-8222-222222222205',
      category_id: '11111111-1111-4111-8111-111111111104',
      category_slug: 'bakery',
      category_name: isMr ? 'बेकरी उत्पादने' : 'Bakery Delights',
      slug: 'cardamom-nankhatai-sample',
      sku_prefix: 'BF-CN',
      status: 'published',
      is_featured: false,
      is_bestseller: true,
      is_sample: true,
      dietary_type: 'veg',
      shelf_life_days: 30,
      name: isMr ? 'वेलची नानकटाई (नमुना)' : 'Cardamom Nankhatai (Sample)',
      short_description: isMr
        ? 'तोंडात विरघळणारी, वेलचीच्या स्वादयुक्त पारंपरिक बेकरी नानकटाई.'
        : 'Melt-in-mouth traditional shortbread cookies scented with green cardamom.',
      description: isMr
        ? 'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. चहाच्या वेळेसाठी खास बेकरी उत्पादन.'
        : 'Sample catalogue item for Phase 01 development. Baked fresh in small batches.',
      ingredients: isMr
        ? 'मैदा, रवा, बेसन, तूप, साखर, वेलची'
        : 'Refined wheat flour, semolina, gram flour, ghee, sugar, green cardamom',
      allergens: isMr ? 'ग्लुटेन (गहू), दूध (तूप)' : 'Contains wheat (gluten) and milk (ghee)',
      storage_instructions: isMr ? 'हवाबंद डब्यात ठेवा.' : 'Store in an airtight tin.',
      seo_title: null,
      seo_description: null,
      cover_image_url: '/images/placeholders/bakery.webp',
      variants: [
        {
          id: 'v-cn-250',
          product_id: '22222222-2222-4222-8222-222222222205',
          sku: 'BF-CN-250',
          label_mr: '२५० ग्रॅम',
          label_en: '250 g',
          weight_grams: 250,
          price_paise: 16000,
          compare_at_paise: null,
          stock_quantity: 35,
          is_default: true,
          is_active: true,
        },
      ],
    },
    {
      id: '22222222-2222-4222-8222-222222222206',
      category_id: '11111111-1111-4111-8111-111111111106',
      category_slug: 'gift-hampers',
      category_name: isMr ? 'सणासुदीचे गिफ्ट हॅम्पर्स' : 'Festive Gift Hampers',
      slug: 'utsav-gift-hamper-sample',
      sku_prefix: 'BF-UH',
      status: 'published',
      is_featured: true,
      is_bestseller: false,
      is_sample: true,
      dietary_type: 'veg',
      shelf_life_days: 25,
      name: isMr ? 'बहार उत्सव गिफ्ट हॅम्पर (नमुना)' : 'Bahar Utsav Gift Hamper (Sample)',
      short_description: isMr
        ? 'मिठाई, नमकीन आणि निवडक सुकामेव्याचा सुंदर सणासुदीचा भेटवस्तू बॉक्स.'
        : 'Curated festive box bringing together signature sweets, savoury namkeen, and dry fruits.',
      description: isMr
        ? 'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. खास प्रसंगांसाठी डिझाइन केलेला प्रीमियम हॅम्पर.'
        : 'Sample catalogue item for Phase 01 development. Designed for celebrations and gifting.',
      ingredients: isMr
        ? 'मिठाई, नमकीन आणि सुकामेवा यांचे मिश्रण'
        : 'Assorted mithai, savoury snacks, and select dry fruits',
      allergens: isMr
        ? 'दूध, सुकामेवा, शेंगदाणे, तीळ'
        : 'Contains milk, tree nuts, peanuts, sesame',
      storage_instructions: isMr
        ? 'थंड व कोरड्या जागी ठेवा.'
        : 'Store in a cool, dry place.',
      seo_title: null,
      seo_description: null,
      cover_image_url: '/images/placeholders/gift-hampers.webp',
      variants: [
        {
          id: 'v-uh-box',
          product_id: '22222222-2222-4222-8222-222222222206',
          sku: 'BF-UH-BOX',
          label_mr: 'प्रीमियम बॉक्स (१ किग्रॅ)',
          label_en: 'Premium Box (1 kg)',
          weight_grams: 1000,
          price_paise: 95000,
          compare_at_paise: 105000,
          stock_quantity: 12,
          is_default: true,
          is_active: true,
        },
      ],
    },
  ];
}

export interface CatalogResult<T> {
  data: T;
  source: 'supabase' | 'sample-fallback';
}

export async function getPublishedCategories(locale: Locale): Promise<CatalogResult<CategoryRecord[]>> {
  try {
    const supabase = await createClient();
    if (!supabase) {
      return { data: SAMPLE_CATEGORIES[locale], source: 'sample-fallback' };
    }

    const { data, error } = await supabase
      .from('categories')
      .select(
        `
        id,
        slug,
        display_order,
        is_published,
        category_translations!inner (
          locale,
          name,
          description
        )
      `,
      )
      .eq('is_published', true)
      .eq('category_translations.locale', locale)
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return { data: SAMPLE_CATEGORIES[locale], source: 'sample-fallback' };
    }

    const mapped: CategoryRecord[] = data.map((row) => {
      const tr = Array.isArray(row.category_translations)
        ? row.category_translations[0]
        : row.category_translations;
      return {
        id: row.id,
        slug: row.slug,
        display_order: row.display_order,
        is_published: row.is_published,
        name: tr?.name ?? row.slug,
        description: tr?.description ?? null,
        image_url: categoryArt(row.slug, true),
      };
    });

    return { data: mapped, source: 'supabase' };
  } catch {
    return { data: SAMPLE_CATEGORIES[locale], source: 'sample-fallback' };
  }
}

export async function getPublishedProducts(
  locale: Locale,
  options?: { categorySlug?: string; featuredOnly?: boolean },
): Promise<CatalogResult<ProductRecord[]>> {
  try {
    const supabase = await createClient();
    if (!supabase) {
      return { data: filterSampleProducts(locale, options), source: 'sample-fallback' };
    }

    let query = supabase
      .from('products')
      .select(
        `
        id,
        category_id,
        slug,
        sku_prefix,
        status,
        is_featured,
        is_bestseller,
        is_sample,
        dietary_type,
        shelf_life_days,
        display_order,
        categories (
          slug,
          category_translations (
            locale,
            name
          )
        ),
        product_translations!inner (
          locale,
          name,
          short_description,
          description,
          ingredients,
          allergens,
          storage_instructions,
          seo_title,
          seo_description
        ),
        product_variants (
          id,
          product_id,
          sku,
          label_mr,
          label_en,
          weight_grams,
          price_paise,
          compare_at_paise,
          stock_quantity,
          is_default,
          is_active
        )
      `,
      )
      .eq('status', 'published')
      .eq('product_translations.locale', locale)
      .order('display_order', { ascending: true });

    if (options?.featuredOnly) {
      query = query.eq('is_featured', true);
    }

    const { data, error } = await query;

    if (error || !data || data.length === 0) {
      return { data: filterSampleProducts(locale, options), source: 'sample-fallback' };
    }

    const mapped: ProductRecord[] = data.map((row) => {
      const tr = Array.isArray(row.product_translations)
        ? row.product_translations[0]
        : row.product_translations;
      const cat = Array.isArray(row.categories) ? row.categories[0] : row.categories;
      const catTr = Array.isArray(cat?.category_translations)
        ? cat.category_translations.find((t: { locale: string }) => t.locale === locale)
        : null;

      return {
        id: row.id,
        category_id: row.category_id,
        category_slug: cat?.slug ?? null,
        category_name: catTr?.name ?? null,
        slug: row.slug,
        sku_prefix: row.sku_prefix,
        status: row.status,
        is_featured: row.is_featured,
        is_bestseller: row.is_bestseller,
        is_sample: row.is_sample,
        dietary_type: row.dietary_type,
        shelf_life_days: row.shelf_life_days,
        name: tr?.name ?? row.slug,
        short_description: tr?.short_description ?? null,
        description: tr?.description ?? null,
        ingredients: tr?.ingredients ?? null,
        allergens: tr?.allergens ?? null,
        storage_instructions: tr?.storage_instructions ?? null,
        seo_title: tr?.seo_title ?? null,
        seo_description: tr?.seo_description ?? null,
        cover_image_url:
          row.is_sample && row.slug === 'besan-laddu-sample'
            ? '/images/placeholders/laddu.webp'
            : categoryArt(cat?.slug, row.is_sample),
        variants: Array.isArray(row.product_variants) ? row.product_variants : [],
      };
    });

    const filtered = options?.categorySlug
      ? mapped.filter((p) => p.category_slug === options.categorySlug)
      : mapped;

    return { data: filtered, source: 'supabase' };
  } catch {
    return { data: filterSampleProducts(locale, options), source: 'sample-fallback' };
  }
}

export async function getPublishedProductBySlug(
  locale: Locale,
  slug: string,
): Promise<CatalogResult<ProductRecord | null>> {
  const result = await getPublishedProducts(locale);
  const found = result.data.find((p) => p.slug === slug) ?? null;
  return { data: found, source: result.source };
}

function filterSampleProducts(
  locale: Locale,
  options?: { categorySlug?: string; featuredOnly?: boolean },
): ProductRecord[] {
  let list = buildSampleProducts(locale);
  if (options?.categorySlug) {
    list = list.filter((p) => p.category_slug === options.categorySlug);
  }
  if (options?.featuredOnly) {
    list = list.filter((p) => p.is_featured);
  }
  return list;
}
