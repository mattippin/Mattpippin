export type Category = {
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  audience: 'Dogs' | 'Cats' | 'All Pets';
};

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  categorySlugs: string[];
  petTypes: ('Dog' | 'Cat')[];
  price: number;
  compareAt?: number;
  subscriptionPrice?: number;
  rating: number;
  reviews: number;
  badges: string[];
  image: string;
  gallery: string[];
  benefits: string[];
  ingredients: string[];
  nutrition: { label: string; value: string }[];
  vetNote: string;
  sku: string;
  inventory: number;
};

export const categories: Category[] = [
  { slug: 'dog-food', name: 'Dog Food', description: 'Organic, high-protein meals built around clean ingredients.', icon: '🐕', color: 'sage', audience: 'Dogs' },
  { slug: 'cat-food', name: 'Cat Food', description: 'Moisture-rich, taurine-forward recipes cats naturally prefer.', icon: '🐈', color: 'cream', audience: 'Cats' },
  { slug: 'treats', name: 'Treats', description: 'Single-origin reward bites with transparent sourcing.', icon: '🥩', color: 'gold', audience: 'All Pets' },
  { slug: 'supplements', name: 'Supplements', description: 'Veterinarian-reviewed support for joints, coat, gut, and calm.', icon: '🌿', color: 'teal', audience: 'All Pets' },
  { slug: 'grooming', name: 'Grooming', description: 'Gentle, plant-based care for skin, coat, paws, and ears.', icon: '🫧', color: 'sage', audience: 'All Pets' },
  { slug: 'health', name: 'Health', description: 'Daily wellness essentials and evidence-informed support.', icon: '🩺', color: 'cream', audience: 'All Pets' },
  { slug: 'dental', name: 'Dental', description: 'Clean breath and plaque support without harsh additives.', icon: '🦷', color: 'teal', audience: 'All Pets' },
  { slug: 'training', name: 'Training', description: 'Humane tools for confident routines and positive reinforcement.', icon: '🎯', color: 'gold', audience: 'Dogs' },
  { slug: 'beds', name: 'Beds', description: 'Restorative sleep built with washable, durable materials.', icon: '🛏️', color: 'cream', audience: 'All Pets' },
  { slug: 'toys', name: 'Toys', description: 'Enrichment toys for healthy play, chewing, and mental stimulation.', icon: '🧸', color: 'sage', audience: 'All Pets' },
  { slug: 'harnesses', name: 'Harnesses', description: 'Trail-ready comfort with secure, adjustable fit.', icon: '🥾', color: 'teal', audience: 'Dogs' },
  { slug: 'collars', name: 'Collars', description: 'Everyday collars using soft, rugged, responsible materials.', icon: '🟤', color: 'gold', audience: 'Dogs' },
  { slug: 'leashes', name: 'Leashes', description: 'Balanced control, comfort, and strength for every walk.', icon: '〰️', color: 'sage', audience: 'Dogs' },
  { slug: 'travel', name: 'Travel', description: 'Calmer road trips, safer carriers, and cleaner adventures.', icon: '🚙', color: 'cream', audience: 'All Pets' },
  { slug: 'cleaning', name: 'Cleaning', description: 'Pet-safe cleanup formulas that protect your home and planet.', icon: '🧽', color: 'teal', audience: 'All Pets' },
  { slug: 'eco-friendly', name: 'Eco Friendly', description: 'Lower-waste essentials and thoughtfully sourced materials.', icon: '♻️', color: 'sage', audience: 'All Pets' },
  { slug: 'senior-pets', name: 'Senior Pets', description: 'Comfort, mobility, digestion, and cognition support for aging pets.', icon: '🤎', color: 'gold', audience: 'All Pets' },
  { slug: 'puppies', name: 'Puppies', description: 'Foundational nutrition and training for confident growth.', icon: '🐶', color: 'cream', audience: 'Dogs' },
  { slug: 'kittens', name: 'Kittens', description: 'High-moisture nutrition and enrichment for early development.', icon: '🐱', color: 'teal', audience: 'Cats' }
];

const dogFoodImage = 'https://images.unsplash.com/photo-1601758064224-c3c3125871fe?auto=format&fit=crop&w=1400&q=82';
const catFoodImage = 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=1400&q=82';
const supplementImage = 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1400&q=82';
const groomingImage = 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1400&q=82';
const gearImage = 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=1400&q=82';
const cleaningImage = 'https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=1400&q=82';

export const products: Product[] = [
  {
    slug: 'forest-feast-grass-fed-beef-dog-food',
    name: 'Forest Feast Grass-Fed Beef Dog Food',
    subtitle: 'Air-dried complete nutrition with organic pumpkin and kelp.',
    categorySlugs: ['dog-food', 'senior-pets'],
    petTypes: ['Dog'],
    price: 68,
    compareAt: 76,
    subscriptionPrice: 57.8,
    rating: 4.9,
    reviews: 1248,
    badges: ['US Made', 'Organic Produce', 'High Protein'],
    image: dogFoodImage,
    gallery: [dogFoodImage, supplementImage, gearImage],
    benefits: ['Supports lean muscle', 'Gentle on sensitive stomachs', 'Air-dried to preserve nutrients'],
    ingredients: ['Grass-fed beef', 'Organic pumpkin', 'Organic carrots', 'Kelp', 'Chia seed', 'Mixed tocopherols'],
    nutrition: [
      { label: 'Crude Protein', value: '36% min' },
      { label: 'Crude Fat', value: '18% min' },
      { label: 'Fiber', value: '5% max' },
      { label: 'Moisture', value: '12% max' }
    ],
    vetNote: 'Formulated for adult dogs who benefit from dense protein and whole-food micronutrients. Transition over 7 days.',
    sku: 'MB-DOG-FF-4LB',
    inventory: 482
  },
  {
    slug: 'wild-salmon-pumpkin-cat-food',
    name: 'Wild Salmon & Pumpkin Cat Food',
    subtitle: 'Moisture-rich pâté with taurine, salmon oil, and prebiotic fiber.',
    categorySlugs: ['cat-food', 'kittens'],
    petTypes: ['Cat'],
    price: 42,
    compareAt: 48,
    subscriptionPrice: 35.7,
    rating: 4.8,
    reviews: 887,
    badges: ['Taurine Rich', 'Hydration Support', 'MSC Salmon'],
    image: catFoodImage,
    gallery: [catFoodImage, groomingImage, supplementImage],
    benefits: ['Supports urinary hydration', 'Omega-3 rich coat support', 'Smooth texture for picky cats'],
    ingredients: ['Wild salmon', 'Organic pumpkin', 'Salmon broth', 'Taurine', 'Cranberry', 'Dandelion greens'],
    nutrition: [
      { label: 'Crude Protein', value: '11% min' },
      { label: 'Crude Fat', value: '6% min' },
      { label: 'Fiber', value: '1.5% max' },
      { label: 'Moisture', value: '78% max' }
    ],
    vetNote: 'Designed for cats needing higher moisture intake. Always keep fresh water available.',
    sku: 'MB-CAT-SAL-12PK',
    inventory: 318
  },
  {
    slug: 'calm-coat-omega-oil',
    name: 'Calm Coat Omega Oil',
    subtitle: 'Sustainably sourced omega blend for skin, coat, and inflammatory balance.',
    categorySlugs: ['supplements', 'health', 'grooming'],
    petTypes: ['Dog', 'Cat'],
    price: 34,
    subscriptionPrice: 28.9,
    rating: 4.9,
    reviews: 1690,
    badges: ['Vet Recommended', 'Human Grade', 'Third-Party Tested'],
    image: supplementImage,
    gallery: [supplementImage, dogFoodImage, catFoodImage],
    benefits: ['Promotes glossy coat', 'Supports seasonal skin comfort', 'Easy pump dosing'],
    ingredients: ['Wild anchovy oil', 'Algal DHA', 'Organic rosemary extract', 'Vitamin E'],
    nutrition: [
      { label: 'EPA', value: '420 mg/tsp' },
      { label: 'DHA', value: '280 mg/tsp' },
      { label: 'Omega-3', value: '1,250 mg/tsp' }
    ],
    vetNote: 'Introduce gradually and refrigerate after opening. Ask your veterinarian before use with anticoagulant medications.',
    sku: 'MB-SUP-OMEGA-8OZ',
    inventory: 1020
  },
  {
    slug: 'joint-thrive-senior-chews',
    name: 'Joint Thrive Senior Chews',
    subtitle: 'Mobility support with green-lipped mussel, MSM, and organic turmeric.',
    categorySlugs: ['supplements', 'health', 'senior-pets'],
    petTypes: ['Dog'],
    price: 39,
    compareAt: 45,
    subscriptionPrice: 33.15,
    rating: 4.9,
    reviews: 2134,
    badges: ['Senior Support', 'No Artificial Flavors', 'Vet Reviewed'],
    image: 'https://images.unsplash.com/photo-1560743641-3914f2c45636?auto=format&fit=crop&w=1400&q=82',
    gallery: [supplementImage, gearImage, dogFoodImage],
    benefits: ['Supports comfortable movement', 'Targets hips and joints', 'Soft chew texture for older dogs'],
    ingredients: ['Green-lipped mussel', 'MSM', 'Organic turmeric', 'Glucosamine HCl', 'Chondroitin sulfate', 'Black pepper extract'],
    nutrition: [
      { label: 'Glucosamine', value: '600 mg/2 chews' },
      { label: 'MSM', value: '500 mg/2 chews' },
      { label: 'Turmeric', value: '150 mg/2 chews' }
    ],
    vetNote: 'Best used daily for at least 30 days. Not a replacement for veterinary diagnosis or pain management.',
    sku: 'MB-SUP-JOINT-90CT',
    inventory: 746
  },
  {
    slug: 'sage-shield-dental-sticks',
    name: 'Sage Shield Dental Sticks',
    subtitle: 'Daily dental support with parsley, kelp, and gentle texture.',
    categorySlugs: ['dental', 'treats'],
    petTypes: ['Dog'],
    price: 24,
    subscriptionPrice: 20.4,
    rating: 4.7,
    reviews: 642,
    badges: ['Fresh Breath', 'Grain Free', 'Daily Care'],
    image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=1400&q=82',
    gallery: [dogFoodImage, cleaningImage, gearImage],
    benefits: ['Helps reduce plaque buildup', 'Made with real herbs', 'Chewy texture encourages longer chewing'],
    ingredients: ['Sweet potato', 'Parsley', 'Kelp', 'Coconut glycerin', 'Chicory root', 'Peppermint'],
    nutrition: [
      { label: 'Crude Protein', value: '8% min' },
      { label: 'Crude Fat', value: '2% min' },
      { label: 'Fiber', value: '4% max' }
    ],
    vetNote: 'Dental chews support hygiene but do not replace routine brushing or professional cleanings.',
    sku: 'MB-DENT-SAGE-30CT',
    inventory: 529
  },
  {
    slug: 'clean-paw-compostable-wipes',
    name: 'Clean Paw Compostable Wipes',
    subtitle: 'Aloe and chamomile wipes for paws, coats, travel, and quick cleanup.',
    categorySlugs: ['grooming', 'cleaning', 'eco-friendly', 'travel'],
    petTypes: ['Dog', 'Cat'],
    price: 18,
    subscriptionPrice: 15.3,
    rating: 4.8,
    reviews: 991,
    badges: ['Compostable', 'Fragrance Free', 'Sensitive Skin'],
    image: cleaningImage,
    gallery: [cleaningImage, groomingImage, catFoodImage],
    benefits: ['Plant-based cleanup', 'Safe for daily use', 'Travel-ready resealable pack'],
    ingredients: ['Purified water', 'Organic aloe', 'Chamomile extract', 'Vegetable glycerin', 'Radish root ferment'],
    nutrition: [
      { label: 'Sheet Count', value: '80 wipes' },
      { label: 'Material', value: 'FSC bamboo fiber' }
    ],
    vetNote: 'For external use only. Avoid eyes and discontinue use if irritation occurs.',
    sku: 'MB-GRM-WIPES-80',
    inventory: 1850
  },
  {
    slug: 'cedar-trail-no-pull-harness',
    name: 'Cedar Trail No-Pull Harness',
    subtitle: 'Soft recycled webbing, reflective trim, and front/back clip control.',
    categorySlugs: ['harnesses', 'training', 'travel'],
    petTypes: ['Dog'],
    price: 58,
    rating: 4.8,
    reviews: 522,
    badges: ['Recycled Webbing', 'Trail Tested', 'Reflective'],
    image: gearImage,
    gallery: [gearImage, dogFoodImage, groomingImage],
    benefits: ['Reduces pulling without choking', 'Adjusts at four points', 'Machine washable'],
    ingredients: ['Recycled nylon webbing', 'Aluminum hardware', 'Neoprene padding'],
    nutrition: [
      { label: 'Sizes', value: 'XS–XL' },
      { label: 'Warranty', value: 'Lifetime repair promise' }
    ],
    vetNote: 'Use a two-finger fit test and remove during unsupervised rest.',
    sku: 'MB-GEAR-HARNESS-CEDAR',
    inventory: 270
  },
  {
    slug: 'puppy-foundation-bundle',
    name: 'Puppy Foundation Bundle',
    subtitle: 'Food, chews, training treats, wipes, and a calmer first-month plan.',
    categorySlugs: ['puppies', 'dog-food', 'training', 'bundles'],
    petTypes: ['Dog'],
    price: 112,
    compareAt: 132,
    subscriptionPrice: 95.2,
    rating: 4.9,
    reviews: 401,
    badges: ['Bundle Savings', 'New Puppy Plan', 'Auto-Reorder'],
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=82',
    gallery: [dogFoodImage, cleaningImage, gearImage],
    benefits: ['Simplifies the first month', 'Pairs nutrition with training', 'Includes printable transition guide'],
    ingredients: ['Forest Feast dog food', 'Training bites', 'Clean Paw wipes', 'Dental sticks', 'Puppy guide'],
    nutrition: [
      { label: 'Savings', value: '15%' },
      { label: 'Best For', value: '8 weeks–12 months' }
    ],
    vetNote: 'Use age-appropriate portions and schedule your first wellness visit within one week of adoption.',
    sku: 'MB-BND-PUPPY-01',
    inventory: 132
  }
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function productsForCategory(slug: string) {
  return products.filter((product) => product.categorySlugs.includes(slug));
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}
