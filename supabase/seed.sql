-- ============================================================================
-- The Bahar Foods — Phase 01 Development Seed Data
-- All products below are clearly marked with is_sample = true.
-- ============================================================================

-- 1. Roles
insert into public.roles (code, name, description) values
  ('customer', 'Customer', 'Standard storefront customer'),
  ('store_admin', 'Store Admin', 'Storefront catalog, order, and content manager'),
  ('super_admin', 'Super Admin', 'Full administrative access including role management')
on conflict (code) do nothing;

-- 2. Public Website Settings
insert into public.website_settings (key, value, is_public) values
  (
    'brand_profile',
    '{
      "name_en": "The Bahar Foods",
      "name_mr": "द बहार फूड्स",
      "tagline_mr": "चव अशी, जी जिभेवर रेंगाळेल!",
      "phone": "+91 9322605453",
      "instagram": "@bahar_hotel",
      "youtube": "https://www.youtube.com/@baharhotelmayani",
      "address_en": "Chandni Chowk, Vita–Mayani Road, Mayani, Khatav Taluka, Satara District, Maharashtra, India",
      "address_mr": "चांदणी चौक, विटा–मायणी रोड, मायणी, ता. खटाव, जि. सातारा, महाराष्ट्र"
    }'::jsonb,
    true
  )
on conflict (key) do update set value = excluded.value, is_public = excluded.is_public;

-- 3. Sample Categories
insert into public.categories (id, slug, display_order, is_published) values
  ('11111111-1111-4111-8111-111111111101', 'sweets', 1, true),
  ('11111111-1111-4111-8111-111111111102', 'namkeen', 2, true),
  ('11111111-1111-4111-8111-111111111103', 'farsan', 3, true),
  ('11111111-1111-4111-8111-111111111104', 'bakery', 4, true),
  ('11111111-1111-4111-8111-111111111105', 'dry-fruits', 5, true),
  ('11111111-1111-4111-8111-111111111106', 'gift-hampers', 6, true)
on conflict (slug) do nothing;

insert into public.category_translations (category_id, locale, name, description) values
  ('11111111-1111-4111-8111-111111111101', 'mr', 'पारंपरिक मिठाई', 'सण-उत्सव आणि खास प्रसंगांसाठी अस्सल पारंपरिक गोड पदार्थ.'),
  ('11111111-1111-4111-8111-111111111101', 'en', 'Traditional Sweets', 'Authentic Maharashtrian and Indian mithai crafted for celebrations.'),
  ('11111111-1111-4111-8111-111111111102', 'mr', 'खमंग नमकीन', 'चहासोबत किंवा प्रवासात आस्वाद घेण्यासाठी कुरकुरीत आणि चविष्ट नमकीन.'),
  ('11111111-1111-4111-8111-111111111102', 'en', 'Artisanal Namkeen', 'Crisp, savoury snacks seasoned with balanced regional spices.'),
  ('11111111-1111-4111-8111-111111111103', 'mr', 'ताजे फरसाण', 'रोजच्या नाश्त्यासाठी आणि पाहुणचारासाठी खमंग फरसाण.'),
  ('11111111-1111-4111-8111-111111111103', 'en', 'Fresh Farsan', 'Classic Maharashtrian farsan varieties prepared in small batches.'),
  ('11111111-1111-4111-8111-111111111104', 'mr', 'बेकरी उत्पादने', 'बटर बिस्किटे, नानकटाई आणि ताजी बेकरी उत्पादने.'),
  ('11111111-1111-4111-8111-111111111104', 'en', 'Bakery Delights', 'Crisp rusks, nankhatai, and heritage bakery favourites.'),
  ('11111111-1111-4111-8111-111111111105', 'mr', 'सुकामेवा', 'निवडक काजू, बदाम, पिस्ता आणि प्रीमियम सुकामेवा.'),
  ('11111111-1111-4111-8111-111111111105', 'en', 'Select Dry Fruits', 'Hand-sorted whole nuts and festive dry fruit assortments.'),
  ('11111111-1111-4111-8111-111111111106', 'mr', 'सणासुदीचे गिफ्ट हॅम्पर्स', 'दिवाळी, लग्नसराई आणि कॉर्पोरेट भेटवस्तूंसाठी आकर्षक गिफ्ट बॉक्सेस.'),
  ('11111111-1111-4111-8111-111111111106', 'en', 'Festive Gift Hampers', 'Curated mithai and dry-fruit gift boxes for weddings and festivals.')
on conflict (category_id, locale) do nothing;

-- 4. Sample Products (clearly flagged is_sample = true)
insert into public.products (id, category_id, slug, sku_prefix, status, is_featured, is_bestseller, is_sample, dietary_type, shelf_life_days, display_order) values
  ('22222222-2222-4222-8222-222222222201', '11111111-1111-4111-8111-111111111101', 'kesar-pedha-sample', 'BF-KP', 'published', true, true, true, 'veg', 10, 1),
  ('22222222-2222-4222-8222-222222222202', '11111111-1111-4111-8111-111111111101', 'besan-laddu-sample', 'BF-BL', 'published', true, true, true, 'veg', 30, 2),
  ('22222222-2222-4222-8222-222222222203', '11111111-1111-4111-8111-111111111102', 'bhajani-chakli-sample', 'BF-BC', 'published', true, true, true, 'veg', 45, 3),
  ('22222222-2222-4222-8222-222222222204', '11111111-1111-4111-8111-111111111103', 'kolhapuri-bhadang-sample', 'BF-KB', 'published', true, false, true, 'veg', 45, 4),
  ('22222222-2222-4222-8222-222222222205', '11111111-1111-4111-8111-111111111104', 'cardamom-nankhatai-sample', 'BF-CN', 'published', false, true, true, 'veg', 30, 5),
  ('22222222-2222-4222-8222-222222222206', '11111111-1111-4111-8111-111111111106', 'utsav-gift-hamper-sample', 'BF-UH', 'published', true, false, true, 'veg', 25, 6)
on conflict (slug) do nothing;

insert into public.product_translations (product_id, locale, name, short_description, description, ingredients, allergens, storage_instructions) values
  (
    '22222222-2222-4222-8222-222222222201', 'mr',
    'केशर पेढा (नमुना उत्पादन)',
    'मऊसर खवा आणि केशराच्या सुगंधाने सजलेला पारंपरिक पेढा.',
    'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. अस्सल चव आणि परंपरेचा संगम असलेला केशर पेढा.',
    'दूध, खवा, साखर, वेलची, केशर',
    'दूध आणि दुग्धजन्य पदार्थ',
    'हवाबंद डब्यात थंड आणि कोरड्या जागी ठेवा.'
  ),
  (
    '22222222-2222-4222-8222-222222222201', 'en',
    'Kesar Pedha (Sample Product)',
    'Rich, slow-simmered khoya pedha finished with aromatic saffron.',
    'Sample catalogue item for Phase 01 development. Traditional saffron-infused pedha crafted in small batches.',
    'Milk solids (khoya), sugar, cardamom, saffron',
    'Contains milk',
    'Store in an airtight container in a cool, dry place.'
  ),
  (
    '22222222-2222-4222-8222-222222222202', 'mr',
    'साजूक तुपातील बेसन लाडू (नमुना उत्पादन)',
    'मंद आचेवर भाजलेल्या हरभरा डाळीच्या पिठाचे आणि साजूक तुपाचे लाडू.',
    'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. सण आणि घरोघरी आवडणारा खमंग बेसन लाडू.',
    'हरभरा डाळीचे पीठ, साजूक तूप, पिठीसाखर, वेलची, काजू',
    'दूध (तूप), सुकामेवा (काजू)',
    'हवाबंद डब्यात खोलीच्या तापमानाला ठेवा.'
  ),
  (
    '22222222-2222-4222-8222-222222222202', 'en',
    'Pure Ghee Besan Laddu (Sample Product)',
    'Slow-roasted gram flour laddus bound with aromatic ghee and cardamom.',
    'Sample catalogue item for Phase 01 development. Classic Maharashtrian festive laddu.',
    'Gram flour, clarified butter (ghee), powdered sugar, cardamom, cashew',
    'Contains milk (ghee) and tree nuts (cashew)',
    'Keep in an airtight jar at room temperature.'
  ),
  (
    '22222222-2222-4222-8222-222222222203', 'mr',
    'भाजणीची चकली (नमुना उत्पादन)',
    'पारंपरिक भाजणीच्या पिठापासून बनवलेली कुरकुरीत आणि खमंग चकली.',
    'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. चहासोबत किंवा दिवाळीच्या फराळासाठी उत्तम.',
    'तांदूळ, चणा डाळ, उडीद डाळ, मूग डाळ, तीळ, ओवा, लाल तिखट, मीठ, खाद्यतेल',
    'तीळ',
    'हवाबंद डब्यात कोरड्या जागी ठेवा.'
  ),
  (
    '22222222-2222-4222-8222-222222222203', 'en',
    'Bhajani Chakli (Sample Product)',
    'Crisp spiral chakli made from roasted multi-grain Maharashtrian bhajani flour.',
    'Sample catalogue item for Phase 01 development. Savoury, crunchy tea-time favourite.',
    'Rice, bengal gram, urad dal, moong dal, sesame seeds, carom seeds, chilli, salt, edible oil',
    'Contains sesame',
    'Store in an airtight container away from moisture.'
  ),
  (
    '22222222-2222-4222-8222-222222222204', 'mr',
    'स्पेशल भडंग (नमुना उत्पादन)',
    'लसूण, कढीपत्ता आणि शेंगदाण्याची खमंग फोडणी दिलेला कुरकुरीत भडंग.',
    'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. सातारा व पश्चिम महाराष्ट्रातील लोकप्रिय चटकदार पदार्थ.',
    'मुरमुरे, शेंगदाणे, डाळं, लसूण, कढीपत्ता, हळद, लाल तिखट, मीठ, खाद्यतेल',
    'शेंगदाणे',
    'हवाबंद पॅकमध्ये ठेवा.'
  ),
  (
    '22222222-2222-4222-8222-222222222204', 'en',
    'Special Spicy Bhadang (Sample Product)',
    'Light puffed rice tossed with garlic, curry leaves, roasted peanuts, and spices.',
    'Sample catalogue item for Phase 01 development. Western Maharashtra regional favourite.',
    'Puffed rice, peanuts, roasted gram, garlic, curry leaves, turmeric, chilli, salt, edible oil',
    'Contains peanuts',
    'Keep tightly sealed to retain crispness.'
  ),
  (
    '22222222-2222-4222-8222-222222222205', 'mr',
    'वेलची नानकटाई (नमुना उत्पादन)',
    'तोंडात विरघळणारी, वेलचीच्या स्वादयुक्त पारंपरिक बेकरी नानकटाई.',
    'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. चहाच्या वेळेसाठी खास बेकरी उत्पादन.',
    'मैदा, रवा, बेसन, तूप, साखर, वेलची',
    'ग्लुटेन (गहू), दूध (तूप)',
    'हवाबंद डब्यात ठेवा.'
  ),
  (
    '22222222-2222-4222-8222-222222222205', 'en',
    'Cardamom Nankhatai (Sample Product)',
    'Melt-in-mouth traditional shortbread cookies scented with green cardamom.',
    'Sample catalogue item for Phase 01 development. Baked fresh in small batches.',
    'Refined wheat flour, semolina, gram flour, ghee, sugar, green cardamom',
    'Contains wheat (gluten) and milk (ghee)',
    'Store in an airtight tin.'
  ),
  (
    '22222222-2222-4222-8222-222222222206', 'mr',
    'बहार उत्सव गिफ्ट हॅम्पर (नमुना उत्पादन)',
    'मिठाई, नमकीन आणि निवडक सुकामेव्याचा सुंदर सणासुदीचा भेटवस्तू बॉक्स.',
    'हा विकास टप्प्यातील नमुना उत्पादन डेटा आहे. खास प्रसंगांसाठी डिझाइन केलेला प्रीमियम हॅम्पर.',
    'मिठाई, नमकीन आणि सुकामेवा यांचे मिश्रण',
    'दूध, सुकामेवा, शेंगदाणे, तीळ',
    'थंड व कोरड्या जागी ठेवा.'
  ),
  (
    '22222222-2222-4222-8222-222222222206', 'en',
    'Bahar Utsav Gift Hamper (Sample Product)',
    'Curated festive box bringing together signature sweets, savoury namkeen, and dry fruits.',
    'Sample catalogue item for Phase 01 development. Designed for celebrations and gifting.',
    'Assorted mithai, savoury snacks, and select dry fruits',
    'Contains milk, tree nuts, peanuts, sesame',
    'Store in a cool, dry place.'
  )
on conflict (product_id, locale) do nothing;

-- 5. Sample Product Variants (integer paise pricing)
insert into public.product_variants (product_id, sku, label_mr, label_en, weight_grams, price_paise, compare_at_paise, stock_quantity, is_default, display_order) values
  ('22222222-2222-4222-8222-222222222201', 'BF-KP-250', '२५० ग्रॅम', '250 g', 250, 22000, 25000, 25, true, 1),
  ('22222222-2222-4222-8222-222222222201', 'BF-KP-500', '५०० ग्रॅम', '500 g', 500, 42000, 48000, 18, false, 2),
  ('22222222-2222-4222-8222-222222222202', 'BF-BL-250', '२५० ग्रॅम', '250 g', 250, 24000, null, 30, true, 1),
  ('22222222-2222-4222-8222-222222222202', 'BF-BL-500', '५०० ग्रॅम', '500 g', 500, 46000, 50000, 20, false, 2),
  ('22222222-2222-4222-8222-222222222203', 'BF-BC-250', '२५० ग्रॅम', '250 g', 250, 14000, null, 40, true, 1),
  ('22222222-2222-4222-8222-222222222203', 'BF-BC-500', '५०० ग्रॅम', '500 g', 500, 26000, 28000, 25, false, 2),
  ('22222222-2222-4222-8222-222222222204', 'BF-KB-250', '२५० ग्रॅम', '250 g', 250, 11000, null, 50, true, 1),
  ('22222222-2222-4222-8222-222222222205', 'BF-CN-250', '२५० ग्रॅम', '250 g', 250, 16000, null, 35, true, 1),
  ('22222222-2222-4222-8222-222222222206', 'BF-UH-BOX', 'प्रीमियम बॉक्स (१ किग्रॅ)', 'Premium Box (1 kg)', 1000, 95000, 105000, 12, true, 1)
on conflict (sku) do nothing;

-- 6. Sample Homepage Banners
insert into public.homepage_banners (id, placement, title_mr, title_en, subtitle_mr, subtitle_en, cta_label_mr, cta_label_en, cta_href, display_order, is_published) values
  (
    '33333333-3333-4333-8333-333333333301',
    'announcement',
    'मायणी, सातारा येथील अस्सल चवीची परंपरा — आता ऑनलाइन!',
    'Authentic taste from Mayani, Satara — now online.',
    null, null, null, null, null, 1, true
  ),
  (
    '33333333-3333-4333-8333-333333333302',
    'hero',
    'अस्सल चवीची बहार.',
    'A Celebration of Authentic Taste.',
    'परंपरेची गोडी आणि खमंग चवींचा आनंद, आता आपल्या घरपोच.',
    'Heritage Maharashtrian sweets, crisp namkeen, and festive hampers crafted in Mayani, Satara.',
    'उत्पादने पहा',
    'Explore Collection',
    '/shop',
    1, true
  )
on conflict (id) do nothing;
