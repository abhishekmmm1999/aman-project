import { Product, CategoryInfo, TransformationStory } from '../types';
import amanSirPortrait from '../assets/images/aman_sir_coach_1787075652228.jpeg';
import amanConsultationImg from '../assets/images/aman_consultation_1787075666053.jpg';
import transWeightLossImg from '../assets/images/Before-after1.jpg';
import transFemaleLossImg from '../assets/images/Before-after2.jpg';
import transYouthMuscleImg from '../assets/images/Before-after3.jpg';
import transFemaleLossImg2 from '../assets/images/Before-after4.jpg';
import transYouthMuscleImg3 from '../assets/images/Before-after5.jpg';

export const COACH_DETAILS = {
  name: 'Mr. Aman Sir',
  title1: '(Founder, JP & Sons Nutrition)',
  title: 'Certified Wellness Coach & Nutrition Specialist',
  company: 'JP & Sons Nutrition',
  phone: '+91 87262 47775',
  phoneRaw: '8726247775',
  whatsappUrl: 'https://wa.me/918726247775',
  instagram: 'jp_nutrition_center_7077',
  instagramUrl: 'https://instagram.com/jp_nutrition_center_7077',
  address: 'Vill-Bhonda, Post-Bhonda, Dist-Jaunpur, Uttar Pradesh',
  pinCode: '221201',
  fullAddress: 'JP & Sons Nutrition Center, Village & Post Bhonda, District Jaunpur, Uttar Pradesh - 221201',
  timings: 'Mon - Sat: 7:00 AM – 8:00 PM | Sun: 8:00 AM – 2:00 PM',
  experience: '2+ Years Experience',
  activeClients: '100+ Happy Clients',
  motto: '80% Nutrition + 20% Exercise = 100% Mindset',
  coachImage: amanSirPortrait,
  consultationImage: amanConsultationImg,
  bio: 'Mr. Aman Sir is a dedicated wellness coach and certified nutrition counselor based in Bhonda, Jaunpur, Uttar Pradesh. Through JP & Sons Nutrition, he has personally guided 100+ men and women in achieving their health and wellness goals, including managing weight, building lean muscle, improving energy levels, and developing healthy eating habits for long-term wellness.',
  credentials: [
    'Certified Holistic Wellness & Diet Coach',
    'Body Composition & Fat Loss Specialist',
    'Certified Nutrition Club Mentor',
    'Official Consultant for Targeted Nutritional Plans'
  ]
};

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'all',
    name: 'All Products',
    hindiName: 'सभी पोषण उत्पाद',
    description: 'Explore the complete authentic wellness & nutrition range',
    iconName: 'Sparkles',
    count: 14
  },
  {
    id: 'weight-management',
    name: 'Weight Management',
    hindiName: 'वजन नियंत्रण (मोटापा / वजन घटाना)',
    description: 'Scientifically calibrated meal replacement shakes & fat-burning boosters',
    iconName: 'Scale',
    count: 4
  },
  {
    id: 'energy-fitness',
    name: 'Energy & Fitness',
    hindiName: 'एनर्जी और फिटनेस (फुर्ती व ताकत)',
    description: 'Revitalizing zero-sugar tea mixes and post-workout protein recovery',
    iconName: 'Zap',
    count: 3
  },
  {
    id: 'daily-wellness',
    name: 'Daily Wellness & Immunity',
    hindiName: 'दैनिक स्वास्थ्य और रोग प्रतिरोधक क्षमता',
    description: 'Essential vitamins, minerals, bone calcium, and heart-healthy Omega-3',
    iconName: 'ShieldCheck',
    count: 4
  },
  {
    id: 'digestive-health',
    name: 'Digestive & Gut Health',
    hindiName: 'पाचन और पेट का स्वास्थ्य',
    description: 'Soothing organic aloe vera juice, dietary fiber, and gastric-resistant probiotics',
    iconName: 'Activity',
    count: 3
  },
  {
    id: 'skin-targeted',
    name: 'Skin, Joints & Kids',
    hindiName: 'त्वचा, जोड़ और बच्चों का पोषण',
    description: 'Collagen peptides for youthful skin, glucosamine for joints, and Dinoshake for kids',
    iconName: 'HeartHandshake',
    count: 3
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'formula-1-shake',
    name: 'Formula 1 Nutritional Shake Mix',
    hindiName: 'फॉर्मूला 1 न्यूट्रीशनल शेक मिक्स',
    category: 'weight-management',
    subcategory: 'Meal Replacement',
    badge: 'Bestseller ⭐',
    rating: 4.9,
    reviewCount: 348,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Kulfi',
    flavors: ['Kulfi (Authentic Indian Taste)', 'Dutch Chocolate', 'French Vanilla', 'Mango', 'Strawberry', 'Paan / Rose'],
    size: '500g Canister',
    servings: 20,
    price: 1980,
    mrp: 2350,
    benefits: [
      'Provides 9g of high-grade soy protein isolate per serving',
      'Packed with 18 essential vitamins, minerals and antioxidants',
      'Low Glycemic Index (GI) certified to prevent sudden sugar spikes',
      'Satisfies hunger for 3 to 4 hours with only ~220 calories per prepared shake',
      'Ideal for healthy weight loss, weight maintenance, or daily balanced breakfast'
    ],
    description: 'Formula 1 Shake Mix is the cornerstone of wellness programs globally. It delivers balanced nutrition with complete proteins, complex carbohydrates, dietary fiber, and key micronutrients in a delicious, easy-to-blend drink. Formulated under strict food safety norms for effective weight management and active living.',
    howToUse: 'Gently shake the canister before each use. Blend or stir 25g (approx. 3 level scoops) of Formula 1 with 250ml of skimmed milk or soy milk. Add 1 scoop of Personalized Protein Powder for extra fullness.',
    ingredients: [
      'Isolated Soy Protein (Non-GMO)',
      'Fructose & Dietary Oat Fiber',
      'Vitamin A, C, D3, E, B-Complex (B1, B2, B6, B12, Niacin, Folic Acid)',
      'Minerals (Calcium, Iron, Magnesium, Zinc, Copper, Chromium, Selenium)',
      'Natural & Nature Identical Flavoring Substances'
    ],
    nutritionHighlights: [
      { label: 'Protein / Serve', value: '9.0 g' },
      { label: 'Calories', value: '90 kcal (Powder)' },
      { label: 'Vitamins & Minerals', value: '18 Active' },
      { label: 'Dietary Fiber', value: '3.0 g' }
    ],
    goalTags: ['Weight Loss', 'Weight Gain', 'Daily Breakfast', 'Active Energy'],
    inStock: true
  },
  {
    id: 'afresh-energy-drink',
    name: 'Afresh Energy Drink Mix',
    hindiName: 'अफ्रेश एनर्जी ड्रिंक मिक्स',
    category: 'energy-fitness',
    subcategory: 'Metabolism Booster',
    badge: 'Popular 🔥',
    rating: 4.95,
    reviewCount: 420,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Elaichi (Cardamom)',
    flavors: ['Elaichi (Cardamom)', 'Lemon Refresh', 'Ginger Twist', 'Peach Sweet', 'Tulsi Ayurvedic', 'Cinnamon Warmth', 'Kashmiri Kahwa'],
    size: '50g Bottle',
    servings: 50,
    price: 740,
    mrp: 890,
    benefits: [
      'Natural source of caffeine from Guarana seed extract & Orange Pekoe extract',
      'Provides an instant boost of energy, alertness, and mental clarity',
      'Rich in antioxidants to fight oxidative stress and cellular fatigue',
      'Zero sugar and only ~4 calories per serving — healthy alternative to sugary tea/coffee',
      'Supports natural thermogenesis and accelerates fat-burning metabolism'
    ],
    description: 'Afresh Energy Drink Mix contains natural plant-based antioxidants and Guarana seed extract to invigorate your body and rejuvenate your senses at any hour of the day. Enjoy it steaming hot on winter mornings or chilled over ice during warm afternoons.',
    howToUse: 'Mix 1g (approx. 1 level spoon) of Afresh Energy Drink Mix in 160ml of hot or cold water. Consume 2 to 3 times a day for consistent alertness and calorie-burning support.',
    ingredients: [
      'Orange Pekoe Extract (Black Tea Leaves)',
      'Green Tea Extract (Camellia sinensis)',
      'Natural Caffeine from Guarana Seed Extract',
      'Citric Acid & Natural Flavors'
    ],
    nutritionHighlights: [
      { label: 'Energy / Serve', value: '3.6 kcal' },
      { label: 'Natural Caffeine', value: '40 mg' },
      { label: 'Total Sugars', value: '0.0 g' },
      { label: 'Antioxidants', value: 'Rich Catechins' }
    ],
    goalTags: ['Fat Burning', 'Mental Focus', 'Zero-Sugar Tea Replacement', 'Energy Boost'],
    inStock: true
  },
  {
    id: 'personalized-protein-powder',
    name: 'Personalized Protein Powder (PPP)',
    hindiName: 'पर्सनलाइज्ड प्रोटीन पाउडर',
    category: 'weight-management',
    subcategory: 'Protein Supplement',
    badge: 'Lean Muscle 💪',
    rating: 4.85,
    reviewCount: 215,
    image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Unflavored (Neutral)',
    flavors: ['Unflavored (Blends easily with Shakes, Soups & Atta)'],
    size: '200g / 400g Pack',
    servings: 33,
    price: 1350,
    mrp: 1580,
    benefits: [
      'Proprietary blend of high-quality Soy Protein Isolate and Whey Protein Concentrate',
      'Supplies 5g of pure protein with only 22 calories per 6g scoop',
      'Helps maintain lean muscle mass while burning body fat',
      'Keeps you feeling fuller for longer periods, stopping snacking cravings',
      'Fat-free, carbohydrate-free, and unflavored for versatile culinary use'
    ],
    description: 'Personalized Protein Powder (PPP) is a convenient, fat-free protein supplement that gives you a healthy boost of clean protein to satisfy hunger and fuel muscle recovery. It can be added seamlessly into your Formula 1 Shake, dal, vegetable soup, or roti dough without altering flavor.',
    howToUse: 'Add 1 to 2 scoops (6g per scoop) of Personalized Protein Powder to your Formula 1 Shake, gravy, soup, or beverage 1 to 3 times daily as per your body protein requirement.',
    ingredients: [
      'Soy Protein Isolate (Non-GMO, IP Certified)',
      'Whey Protein Concentrate',
      'Silicon Dioxide (Anti-caking agent)'
    ],
    nutritionHighlights: [
      { label: 'Protein / 6g Scoop', value: '5.0 g' },
      { label: 'Carbohydrates', value: '0.3 g' },
      { label: 'Fat', value: '0.1 g' },
      { label: 'Calories', value: '22 kcal' }
    ],
    goalTags: ['Muscle Building', 'Appetite Control', 'Metabolism Support', 'Weight Loss'],
    inStock: true
  },
  {
    id: 'herbal-control',
    name: 'Herbal Control Thermogenic Tablets',
    hindiName: 'हर्बल कंट्रोल थर्मोजेनिक टैबलेट',
    category: 'weight-management',
    subcategory: 'Metabolism Support',
    badge: 'Fat Burner 🔥',
    rating: 4.8,
    reviewCount: 164,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Herbal Tablets',
    flavors: ['Tablets (90 Count)'],
    size: '90 Tablets Bottle',
    servings: 45,
    price: 2150,
    mrp: 2520,
    benefits: [
      'Blend of Green Tea, Black Tea, and Oolong Tea extracts for metabolic speed',
      'Enhances thermogenesis (the body\'s natural rate of burning stored calories)',
      'Provides sustained alertness without energy crashes or jitters',
      'Helps target stubborn abdominal and visceral fat deposits',
      'Contains natural polyphenols to fight free radicals'
    ],
    description: 'Herbal Control is an advanced dietary supplement meticulously formulated with an elite blend of tea extracts. It helps stimulate thermogenesis and fuel your metabolism so you burn calories efficiently throughout your daily routine.',
    howToUse: 'Take 1 tablet three times a day with meals or alongside your morning and afternoon Afresh drink.',
    ingredients: [
      'Green Tea Extract (50% EGCG)',
      'Black Tea Leaf Extract',
      'Oolong Tea Extract',
      'Ginger Root Extract',
      'Pomegranate Seed Extract'
    ],
    nutritionHighlights: [
      { label: 'Green Tea Polyphenols', value: 'High Potency' },
      { label: 'Daily Serving', value: '3 Tablets' },
      { label: 'Form', value: 'Vegetarian Tablets' }
    ],
    goalTags: ['Fat Loss', 'Belly Fat', 'Thermogenesis', 'Metabolic Health'],
    inStock: true
  },
  {
    id: 'cell-u-loss',
    name: 'Cell-U-Loss Fluid Balance Tablets',
    hindiName: 'सेल-यू-लॉस फ्लूइड बैलेंस टैबलेट',
    category: 'weight-management',
    subcategory: 'Fluid Balance',
    badge: 'Inch Loss 📏',
    rating: 4.78,
    reviewCount: 130,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Herbal Tablets',
    flavors: ['Tablets (90 Count)'],
    size: '90 Tablets Bottle',
    servings: 30,
    price: 1540,
    mrp: 1820,
    benefits: [
      'Contains Corn Silk extract to support healthy elimination of excess cellular water',
      'Replenishes vital electrolytes (Potassium & Magnesium) to prevent mineral imbalance',
      'Helps reduce bloating, water retention, and puffy skin for noticeable inch-loss',
      'Promotes clean urinary tract functioning and smooth lymphatic drainage'
    ],
    description: 'Cell-U-Loss is formulated with pure Corn Silk extract, dandelion, and potassium to assist your body in flushing out accumulated excess water weight and restoring natural fluid balance for a leaner, toned silhouette.',
    howToUse: 'Take 1 tablet three times a day with plenty of water, preferably with meals.',
    ingredients: ['Corn Silk Extract (Zea mays)', 'Potassium Chloride', 'Magnesium Oxide', 'Parsley Herb Extract', 'Dandelion Leaf'],
    nutritionHighlights: [
      { label: 'Corn Silk Extract', value: 'Potent Botanical' },
      { label: 'Potassium', value: 'Electrolyte Fortified' },
      { label: 'Serving', value: '90 Tablets' }
    ],
    goalTags: ['Inch Loss', 'Anti-Bloating', 'Water Retention', 'Toning'],
    inStock: true
  },
  {
    id: 'herbal-aloe-concentrate',
    name: 'Herbal Aloe Concentrate Juice',
    hindiName: 'हर्बल एलो कॉन्सेंट्रेट जूस',
    category: 'digestive-health',
    subcategory: 'Gut Health & Detox',
    badge: 'Gut Detox 🌿',
    rating: 4.9,
    reviewCount: 280,
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Original Herbal (with subtle citrus)',
    flavors: ['Original Herbal', 'Juicy Mango', 'Sweet Mandarin Orange'],
    size: '500ml Bottle',
    servings: 33,
    price: 2450,
    mrp: 2890,
    benefits: [
      'Made from whole leaf Aloe Vera using cold-press extraction to preserve active enzymes',
      'Soothes the inner stomach lining, relieves acidity, gas, and digestive discomfort',
      'Enhances intestinal nutrient absorption from your daily diet and shakes',
      'Supports cellular hydration and internal toxin cleansing for glowing skin'
    ],
    description: 'Herbal Aloe Concentrate is a refreshing tonic that calms your digestive system and assists the body’s natural self-cleansing action. It is an essential component of the morning wellness ritual.',
    howToUse: 'Mix 15ml (approx. 3 capfuls) of Aloe Concentrate with 120ml to 240ml of plain water. Drink first thing in the morning on an empty stomach or before meals.',
    ingredients: ['Purified Whole Leaf Aloe Vera Gel (Decolorized)', 'Chamomile Flower Extract', 'Citric Acid', 'Natural Citrus Essence'],
    nutritionHighlights: [
      { label: 'Aloe Vera Purity', value: 'Premium Grade' },
      { label: 'Calories', value: '< 5 kcal / serve' },
      { label: 'Sugars', value: '0.0 g' }
    ],
    goalTags: ['Digestive Comfort', 'Detoxification', 'Acidity Relief', 'Skin Cleansing'],
    inStock: true
  },
  {
    id: 'active-fiber-complex',
    name: 'Active Fiber Complex Powder',
    hindiName: 'एक्टिव फाइबर कॉम्प्लेक्स पाउडर',
    category: 'digestive-health',
    subcategory: 'Dietary Fiber',
    badge: 'Digestion 🍎',
    rating: 4.82,
    reviewCount: 145,
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Delicious Apple',
    flavors: ['Crisp Green Apple Flavor', 'Unflavored Natural'],
    size: '210g Tub',
    servings: 30,
    price: 1890,
    mrp: 2200,
    benefits: [
      'Delivers 5g of balanced soluble and insoluble dietary fiber per serving',
      'Promotes healthy bowel regularity and relieves sluggish constipation',
      'Feeds beneficial gut bacteria (prebiotic action) for a robust microbiome',
      'Helps maintain healthy cholesterol and normal blood sugar levels'
    ],
    description: 'A delicious apple-flavored fiber drink that helps meet your daily recommended 25-30g fiber intake. Insoluble fiber adds bulk for easy transit, while soluble fiber binds cholesterol and feeds healthy probiotics.',
    howToUse: 'Mix 1 scoop (7g) with 240ml of water, or stir directly into your morning Formula 1 Shake or juice. Take 1 to 2 times daily.',
    ingredients: ['Sugarcane Fiber', 'Apple Fiber', 'Citrus Fiber', 'Inulin (Chicory Root Prebiotic)', 'Soy Fiber'],
    nutritionHighlights: [
      { label: 'Dietary Fiber / Serve', value: '5.0 g' },
      { label: 'Soluble Fiber', value: '3.0 g' },
      { label: 'Insoluble Fiber', value: '2.0 g' }
    ],
    goalTags: ['Constipation Relief', 'Gut Microbiome', 'Heart Health', 'Fullness'],
    inStock: true
  },
  {
    id: 'simply-probiotic',
    name: 'Simply Probiotic Powder Stick Packs',
    hindiName: 'सिम्पली प्रोबायोटिक',
    category: 'digestive-health',
    subcategory: 'Microbiome Support',
    badge: '1 Billion CFU 🛡️',
    rating: 4.92,
    reviewCount: 110,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Unflavored Stick Pack',
    flavors: ['Neutral Unflavored (30 Packets)'],
    size: '30 Single-Serve Packets (30g)',
    servings: 30,
    price: 2150,
    mrp: 2490,
    benefits: [
      'Delivers 1 Billion active patented Bacillus coagulans probiotic cultures per packet',
      'Patented GanedenBC30 spore-forming strain survives harsh stomach acid intact',
      'Balances good vs. bad bacteria to prevent gas, bloating, and indigestion',
      'No refrigeration needed — highly shelf-stable and travel-friendly'
    ],
    description: 'Simply Probiotic provides 1 billion active CFU of a specialized strain that forms a protective spore shell, ensuring up to 70% more live beneficial bacteria reach your intestines compared to standard yogurt probiotics.',
    howToUse: 'Mix 1 packet into 350ml of cold, warm, or hot water, tea, or your Formula 1 Shake. Consume once daily.',
    ingredients: ['Bacillus coagulans (GanedenBC30)', 'Organic Inulin Carrier'],
    nutritionHighlights: [
      { label: 'Active CFU Count', value: '1 Billion' },
      { label: 'Refrigeration', value: 'Not Required' },
      { label: 'Sugar & Calories', value: '0 g / 0 kcal' }
    ],
    goalTags: ['Gut Immunity', 'Bloat Relief', 'Healthy Flora', 'Daily Health'],
    inStock: true
  },
  {
    id: 'multivitamin-mineral',
    name: 'Formula 2 Multivitamin Mineral & Herbal Tablets',
    hindiName: 'फॉर्मूला 2 मल्टीविटामिन एवं मिनरल',
    category: 'daily-wellness',
    subcategory: 'Micronutrient Support',
    badge: 'Essential Daily 💊',
    rating: 4.88,
    reviewCount: 260,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Herbal Coated Tablets',
    flavors: ['Tablets (90 Count)'],
    size: '90 Tablets Bottle',
    servings: 30,
    price: 1480,
    mrp: 1750,
    benefits: [
      'Comprehensive profile of 21 essential vitamins, minerals, and potent herbs',
      'Supports healthy immune function, bone strength, hair, and cellular vitality',
      'B-vitamins assist energy conversion from carbohydrates, fats, and proteins',
      'Antioxidant vitamins C, E, and Beta-carotene protect against oxidative stress'
    ],
    description: 'Even healthy diets can have micronutrient gaps. Formula 2 Multivitamin provides scientific daily supplementation to ensure your body operates at peak physiological vitality and resilience.',
    howToUse: 'Take 1 tablet three times daily with meals (breakfast, lunch, dinner).',
    ingredients: ['Vitamins A, C, D3, E, K, B1, B2, B6, B12, Folic Acid, Biotin', 'Calcium, Magnesium, Zinc, Iodine, Selenium, Copper, Manganese, Chromium', 'Astragalus Root, Gotu Kola & Hawthorn Berry Extracts'],
    nutritionHighlights: [
      { label: 'Essential Nutrients', value: '21 Micronutrients' },
      { label: 'Serving', value: '90 Herbal Tablets' },
      { label: 'Immunity Support', value: 'High Potency C & Zinc' }
    ],
    goalTags: ['Immune Health', 'Daily Energy', 'Hair & Nail Health', 'Vitality'],
    inStock: true
  },
  {
    id: 'calcium-plus',
    name: 'Calcium Plus (with Vitamin D & Magnesium)',
    hindiName: 'कैल्शियम प्लस (विटामिन डी और मैग्नीशियम युक्त)',
    category: 'daily-wellness',
    subcategory: 'Bone & Joint Health',
    badge: 'Strong Bones 🦴',
    rating: 4.85,
    reviewCount: 190,
    image: 'https://images.unsplash.com/photo-1584365685547-9a5fb6f3a70c?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Tablets',
    flavors: ['Tablets (60 Count)'],
    size: '60 Tablets Bottle',
    servings: 30,
    price: 1190,
    mrp: 1390,
    benefits: [
      'High-potency Calcium Carbonate fortified with Vitamin D3 and Magnesium',
      'Vitamin D3 maximizes intestinal calcium absorption for dense, healthy bones',
      'Magnesium, Zinc, Copper, and Manganese support connective tissues & teeth',
      'Reduces age-related bone loss risk and eases joint creakiness'
    ],
    description: 'Calcium Plus is a balanced formula engineered to reinforce bone density and muscular contraction efficiency. Essential for men, women above 30, mothers, and seniors.',
    howToUse: 'Take 1 tablet twice daily with food or milk.',
    ingredients: ['Calcium Carbonate', 'Vitamin D3 (Cholecalciferol)', 'Magnesium Oxide', 'Zinc Gluconate', 'Copper Sulfate', 'Manganese Sulfate'],
    nutritionHighlights: [
      { label: 'Elemental Calcium / Tab', value: '333 mg' },
      { label: 'Vitamin D3', value: '100 IU' },
      { label: 'Magnesium', value: '67 mg' }
    ],
    goalTags: ['Bone Strength', 'Joint Mobility', 'Women Health', 'Senior Wellness'],
    inStock: true
  },
  {
    id: 'herbalifeline-omega-3',
    name: 'Herbalifeline Triple Omega-3 Fish Oil',
    hindiName: 'हर्बलाइफलाइन ओमेगा-3 फिश ऑयल',
    category: 'daily-wellness',
    subcategory: 'Cardiovascular & Brain',
    badge: 'Heart Health ❤️',
    rating: 4.95,
    reviewCount: 310,
    image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Softgels (Odourless)',
    flavors: ['Softgels with Thyme & Peppermint Essential Oils (60 Count)'],
    size: '60 Softgels Bottle',
    servings: 30,
    price: 2650,
    mrp: 3100,
    benefits: [
      'Ultra-purified marine lipid oil rich in EPA and DHA Omega-3 fatty acids',
      'Supports healthy heart rhythm, arterial flexibility, and normal triglyceride levels',
      'Nourishes brain cells, cognitive memory, and visual acuity',
      'Infused with essential oils of thyme, peppermint, and clove to eliminate fishy aftertaste or burps'
    ],
    description: 'Herbalifeline is a premier Omega-3 supplement molecularly distilled for maximum purity. Certified free from heavy metals, lead, and mercury, ensuring optimal cardiovascular and cognitive nourishment.',
    howToUse: 'Take 1 softgel two to three times daily, preferably with your meals.',
    ingredients: ['Molecularly Distilled Fish Oil', 'EPA (Eicosapentaenoic Acid)', 'DHA (Docosahexaenoic Acid)', 'Vitamin E (d-Alpha Tocopherol)', 'Thyme Oil, Peppermint Oil, Clove Oil'],
    nutritionHighlights: [
      { label: 'EPA + DHA / Softgel', value: '500+ mg' },
      { label: 'Purity Standard', value: 'Heavy Metal Free' },
      { label: 'Aftertaste', value: 'Zero Fishy Burps' }
    ],
    goalTags: ['Heart Care', 'Brain Focus', 'Joint Lubrication', 'Cholesterol Control'],
    inStock: true
  },
  {
    id: 'skin-booster-collagen',
    name: 'Skin Booster Hydrolyzed Collagen Peptides',
    hindiName: 'स्किन बूस्टर हाइड्रोलाइज्ड कोलेजन',
    category: 'skin-targeted',
    subcategory: 'Beauty & Anti-Aging',
    badge: 'Glow & Elasticity ✨',
    rating: 4.93,
    reviewCount: 220,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Zesty Orange',
    flavors: ['Zesty Orange (30 Sachets)'],
    size: '30 Sachets (300g)',
    servings: 30,
    price: 3650,
    mrp: 4200,
    benefits: [
      'Hydrolyzed fish collagen peptides with high bioavailability for dermal absorption',
      'Helps improve skin elasticity, hydration, and reduces fine lines and wrinkles',
      'Fortified with Vitamin C, B2, B3, B6, and Biotin for stronger nails & luscious hair',
      'Convenient single-serve sachets in delicious natural orange flavor'
    ],
    description: 'Beauty starts from within. Skin Booster provides bioactive collagen peptides that trigger fibroblast cells to synthesize new collagen matrix in the dermis, restoring youthfulness, firmness, and natural radiant glow.',
    howToUse: 'Empty 1 sachet (10g) into 240ml of water. Stir well and drink once daily.',
    ingredients: ['Hydrolyzed Marine Collagen Peptides', 'L-Ascorbic Acid (Vitamin C)', 'Niacinamide (Vitamin B3)', 'Biotin (Vitamin B7)', 'Riboflavin (Vitamin B2)', 'Pyridoxine (Vitamin B6)', 'Natural Orange Flavor'],
    nutritionHighlights: [
      { label: 'Collagen Peptides', value: '5000 mg / Sachet' },
      { label: 'Biotin & Vit C', value: '100% Daily Value' },
      { label: 'Skin Firmness', value: 'Clinically Proven' }
    ],
    goalTags: ['Youthful Glow', 'Anti-Aging', 'Hair & Nails', 'Skin Elasticity'],
    inStock: true
  },
  {
    id: 'joint-support',
    name: 'Joint Support Glucosamine & Scutellaria',
    hindiName: 'जॉइंट सपोर्ट ग्लूकोसामाइन',
    category: 'skin-targeted',
    subcategory: 'Joints & Cartilage',
    badge: 'Easy Movement 🏃',
    rating: 4.86,
    reviewCount: 140,
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Tablets',
    flavors: ['Tablets (90 Count)'],
    size: '90 Tablets Bottle',
    servings: 45,
    price: 2380,
    mrp: 2750,
    benefits: [
      'Formulated with Glucosamine Hydrochloride to help rebuild damaged joint cartilage',
      'Includes Scutellaria baicalensis root extract to relieve joint stiffness and swelling',
      'Fortified with Copper and Manganese for healthy connective collagen synthesis',
      'Restores ease of walking, stair climbing, and athletic flexibility'
    ],
    description: 'Joint Support provides the foundational building blocks required to maintain healthy synovial joint fluid and cushion cartilage so you stay active and pain-free.',
    howToUse: 'Take 1 tablet twice a day with meals.',
    ingredients: ['Glucosamine HCl (500mg)', 'Scutellaria baicalensis Extract', 'Manganese Gluconate', 'Copper Gluconate', 'Selenium'],
    nutritionHighlights: [
      { label: 'Glucosamine HCl', value: '1000 mg / Day' },
      { label: 'Scutellaria Root', value: 'Anti-Inflammatory' },
      { label: 'Cartilage Support', value: 'Advanced Matrix' }
    ],
    goalTags: ['Knee Comfort', 'Cartilage Health', 'Mobility', 'Flexibility'],
    inStock: true
  },
  {
    id: 'dinoshake-kids',
    name: 'Dinoshake Kids Nutritional Shake Mix',
    hindiName: 'डायनोशेक बच्चों का पोषण शेक',
    category: 'skin-targeted',
    subcategory: 'Children\'s Growth',
    badge: 'Kids Favorite 🦖',
    rating: 4.94,
    reviewCount: 175,
    image: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=800&q=80',
    defaultFlavor: 'Choco Delight',
    flavors: ['Choco Delight (Rich Chocolate)', 'Sweet Strawberry Burst'],
    size: '200g Tub',
    servings: 20,
    price: 1120,
    mrp: 1320,
    benefits: [
      'Specially designed for growing children aged 2 years and above',
      'Provides high-quality milk protein, calcium, and essential vitamins',
      'Supports healthy physical growth, bone development, and sharp memory',
      'Delicious taste that kids love drinking without any fuss'
    ],
    description: 'Dinoshake is a wholesome, delicious nutritional drink crafted to fulfill the vital growth requirements of active children. Fortified with essential macronutrients and micronutrients to support immunity and academic energy.',
    howToUse: 'Stir or blend 2 level scoops (10g) of Dinoshake into a 240ml glass of warm or cold milk.',
    ingredients: ['Milk Protein Concentrate', 'Whey Protein', 'Calcium Phosphate', 'Iron, Zinc, Iodine', 'Vitamins A, C, D, E & B-Complex', 'Natural Cocoa Powder'],
    nutritionHighlights: [
      { label: 'Protein / Serve', value: '6.0 g' },
      { label: 'Calcium & Vit D', value: 'Bone Growth' },
      { label: 'Brain Nutrients', value: 'Iron & Zinc' }
    ],
    goalTags: ['Kids Height & Weight', 'Immunity for Children', 'Sharp Focus', 'Healthy Growth'],
    inStock: true
  }
];

export const WELLNESS_STACKS = [
  {
    id: 'weight-loss-starter',
    name: '30-Day Ultimate Weight Loss & Fat Burn Stack',
    hindiName: '30 दिन का संपूर्ण वजन घटाने का कॉम्बो',
    tag: 'Most Popular',
    discount: 'Save 15%',
    price: 5950,
    mrp: 6990,
    products: ['Formula 1 Shake (Choice of Flavor)', 'Afresh Energy Drink', 'Personalized Protein Powder', 'Herbal Control Tablets'],
    description: 'The definitive daily regimen for dropping 3 to 6 kg per month safely. Replace breakfast and dinner with Formula 1 + PPP shake, drink Afresh twice daily for metabolism, and take Herbal Control to burn stored visceral fat.',
    goal: 'Weight Loss & Inch Loss'
  },
  {
    id: 'lean-muscle-fitness',
    name: 'Lean Muscle & High Stamina Athletic Stack',
    hindiName: 'लीन मसल और फुर्तीला शरीर कॉम्बो',
    tag: 'Athletes & Gym',
    discount: 'Save 12%',
    price: 5750,
    mrp: 6650,
    products: ['Formula 1 Shake (Dutch Chocolate)', 'Personalized Protein Powder (400g)', 'Afresh Energy Drink (Peach)', 'Multivitamin Mineral Tablets'],
    description: 'Formulated for men and women wanting to sculpt toned muscle, boost workout endurance, and accelerate post-training recovery with premium non-bloating protein.',
    goal: 'Muscle Building & Fitness'
  },
  {
    id: 'gut-detox-energy',
    name: 'Healthy Gut, Acidity Relief & Energy Trio',
    hindiName: 'पेट शुद्धि, एसिडिटी राहत और ताजगी कॉम्बो',
    tag: 'Digestion & Detox',
    discount: 'Save 14%',
    price: 5200,
    mrp: 6080,
    products: ['Herbal Aloe Concentrate Juice', 'Active Fiber Complex (Apple)', 'Afresh Energy Drink (Ginger/Lemon)'],
    description: 'Heals the gut lining, eliminates chronic bloating and acidity, restores smooth morning bowel movements, and floods your cells with pure botanical energy.',
    goal: 'Digestive Health & Detox'
  },
  {
    id: 'youthful-skin-vitality',
    name: 'Radiant Skin, Hair & Anti-Aging Beauty Pack',
    hindiName: 'चमकदार त्वचा एवं बालों का पोषण पैक',
    tag: 'Beauty & Glow',
    discount: 'Save 10%',
    price: 7450,
    mrp: 8650,
    products: ['Skin Booster Hydrolyzed Collagen', 'Herbalifeline Triple Omega-3', 'Formula 1 Shake Mix', 'Multivitamin Mineral Tablets'],
    description: 'Clinical grade marine collagen peptides paired with Omega-3 and vital micronutrients to reverse signs of aging, hydrate dull skin, and strengthen thinning hair.',
    goal: 'Skin Radiance & Longevity'
  }
];

export const TRANSFORMATION_STORIES: TransformationStory[] = [
  {
    id: 'ravi-sharma',
    name: 'Aman Maurya',
    age: 26,
    location: 'Bhonda, Jaunpur, Uttar Pradesh',
    duration: '4 Months',
    weightChange: '-18 kg Fat Loss',
    beforeWeight: '94 kg',
    afterWeight: '76 kg',
    story: 'Before meeting Aman Sir at JP & Sons Nutrition Center, I struggled with extreme belly fat, knee pain, and afternoon lethargy. I had tried skipping meals, which only worsened my cravings. Aman Sir designed a customized 90-day plan with Formula 1 Kulfi Shake and Afresh. Today, I feel 10 years younger and my waist dropped from 38 to 32 inches!',
    coachNote: 'Ravi followed the morning and evening shake protocol with strict water intake (4L/day) and 20 mins evening walking. Outstanding consistency!',
    imageBefore: transWeightLossImg,
    imageAfter: transWeightLossImg,
    program: '30-Day Ultimate Fat Burn Plan',
    rating: 5,
    verified: true
  },
  {
    id: 'sunita-devi',
    name: 'Aarti Mam',
    age: 42,
    location: 'Varanasi, UP',
    duration: '3 Months',
    weightChange: '-13 kg Loss & Acidity Healed',
    beforeWeight: '78 kg',
    afterWeight: '65 kg',
    story: 'Post-menopause weight gain and severe acidity made my life miserable. With Aman Sir\'s warm daily guidance on WhatsApp, I started Herbal Aloe Concentrate and Mango Formula 1. Not only did I lose 13 kgs, but my chronic acidity has completely vanished!',
    coachNote: 'Sunita ji replaced her heavy fried breakfast with soothing Aloe + Shake. Her energy and skin glow are truly inspiring.',
    imageBefore: transFemaleLossImg,
    imageAfter: transFemaleLossImg,
    program: 'Digestive Detox & Weight Control',
    rating: 5,
    verified: true
  },
  {
    id: 'amit-yadav',
    name: 'Amit Yadav',
    age: 26,
    location: 'Bhonda, Jaunpur',
    duration: '90 Days',
    weightChange: '+7.5 kg Lean Muscle Gain',
    beforeWeight: '55 kg',
    afterWeight: '62.5 kg',
    story: 'I was very skinny and felt self-conscious among friends. Aman Sir introduced me to the Muscle Gain protocol adding Personalized Protein Powder and Dinoshake along with regular home workouts. My body has transformed into athletic shape with defined muscles!',
    coachNote: 'Amit consumed Formula 1 Shake post-meals along with high protein snacks. Great discipline and dedication.',
    imageBefore: transYouthMuscleImg,
    imageAfter: transYouthMuscleImg,
    program: 'Lean Muscle & Stamina Stack',
    rating: 5,
    verified: true
  },
  {
    id: 'priya-singh',
    name: 'Priya Singh',
    age: 29,
    location: 'Lucknow, UP',
    duration: '100 Days',
    weightChange: '-15 kg Post-Pregnancy Loss',
    beforeWeight: '81 kg',
    afterWeight: '66 kg',
    story: 'Losing post-pregnancy weight seemed impossible until I contacted Aman Sir through Instagram. The customized coaching, tasty chocolate shakes, and Skin Booster collagen helped me shed 15 kgs while regaining glowing skin and hair strength!',
    coachNote: 'Priya maintained optimal hydration and balanced macro nutrition without impacting nursing vitality.',
    imageBefore: transFemaleLossImg2,
    imageAfter: transFemaleLossImg2,
    program: 'Post-Pregnancy Glow & Wellness',
    rating: 5,
    verified: true
  },
  {
    id: 'manoj-upadhyay',
    name: 'Manoj Upadhyay',
    age: 48,
    location: 'Bhadohi, UP',
    duration: '5 Months',
    weightChange: '-22 kg Transformation',
    beforeWeight: '102 kg',
    afterWeight: '80 kg',
    story: 'At 102 kg, climbing stairs felt like a mountain. My doctor advised immediate weight reduction. Visiting JP & Sons Nutrition Center in Jaunpur was the best decision. Aman Sir monitored my body fat index every single Sunday. Today I walk 6 kilometers effortlessly!',
    coachNote: 'Manoj ji committed 100% to the 80% Nutrition + 20% Exercise philosophy. An absolute champion transformation.',
    imageBefore: transYouthMuscleImg3,
    imageAfter: transYouthMuscleImg3,
    program: 'Senior Fitness & Full Fat Loss',
    rating: 5,
    verified: true
  }
];

export const FAQS = [
  {
    question: 'How do I start my personalized nutrition plan with Mr. Aman Sir?',
    answer: 'Starting is simple and free! You can click "Book Free Consultation" or WhatsApp Mr. Aman Sir directly at +91 87262 47775. He will conduct a free body composition assessment, understand your health history and dietary preferences, and craft a step-by-step personalized diet chart and product combo.'
  },
  {
    question: 'Are JP & Sons Nutrition products 100% authentic and safe?',
    answer: 'Yes, 100%! All products distributed through JP & Sons Nutrition Center are genuine, sealed, fresh batch nutritional supplements compliant with strict FSSAI food safety standards. We guarantee 100% authenticity on every canister, shake, and supplement.'
  },
  {
    question: 'How does the Formula 1 Shake work for weight loss vs weight gain?',
    answer: 'For Weight Loss: Replace 2 regular meals daily (typically breakfast and dinner) with 1 prepared Formula 1 Shake + Personalized Protein Powder, and eat 1 colorful balanced lunch with 2 healthy snacks. For Weight Gain: Drink Formula 1 Shake 2 to 3 times a day in addition to your three standard meals.'
  },
  {
    question: 'Do you provide home delivery in Jaunpur and other cities?',
    answer: 'Yes! We offer same-day or next-day pickup directly from our Center at Vill-Bhonda, Jaunpur (PIN 221201). For clients across Uttar Pradesh and all over India, we provide express insured courier home delivery with tracking.'
  },
  {
    question: 'Do I need to do heavy gym workouts to see results?',
    answer: 'Not at all! Our philosophy is "80% Nutrition + 20% Physical Activity + 100% Mindset". 80% of your body composition transformation happens through proper caloric control, cellular nutrition, and hydration. Simple 20-30 minutes daily brisk walking or light yoga is more than sufficient.'
  },
  {
    question: 'How do I order products or stacks seen on this website?',
    answer: 'You can add items to your Consultation Cart on this website and click "Send Order to Aman Sir via WhatsApp", or directly message Mr. Aman Sir at +91 87262 47775 with your desired products. You can pay via UPI (Google Pay, PhonePe, Paytm), Net Banking, or Cash at the Bhonda, Jaunpur Center.'
  },
  {
    question: 'What is the timing and exact location of JP & Sons Nutrition Center?',
    answer: 'Our center is located at: Vill-Bhonda, Post-Bhonda, Dist-Jaunpur, Uttar Pradesh, PIN 221201. We are open Monday to Saturday from 7:00 AM to 8:00 PM, and Sunday from 8:00 AM to 2:00 PM for free body fat analysis, shake tastings, and in-person consultations.'
  }
];

export const TESTIMONIALS = [
  {
    name: 'Anand Prakash Srivastava',
    location: 'Civil Lines, Jaunpur',
    rating: 5,
    text: 'Aman Sir is the most caring and dedicated wellness coach in Jaunpur. In just 60 days, I lost 9 kg without any weakness. The Afresh energy drink has completely replaced my 4 cups of milky tea!',
    date: 'February 2025'
  },
  {
    name: 'Pooja Verma',
    location: 'Kerakat, Jaunpur',
    rating: 5,
    text: 'The Formula 1 Kulfi flavor is so delicious! My whole family is now taking daily multivitamins and shakes. JP & Sons Nutrition provides 100% authentic products and genuine guidance.',
    date: 'January 2025'
  },
  {
    name: 'Vikram Singh',
    location: 'Mariahu, Jaunpur',
    rating: 5,
    text: 'I used to feel exhausted by 2 PM. Aman Sir guided me on hydration, protein timing, and Herbal Aloe. My energy levels are high all day and my tummy bloating is gone.',
    date: 'March 2025'
  }
];
