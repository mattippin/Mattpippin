export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  hero: string;
  sections: { heading: string; body: string }[];
};

export const faqs = [
  {
    question: 'Are Mossbark products organic?',
    answer: 'We prioritize certified organic, responsibly grown, and traceable ingredients wherever possible. Product pages identify certifications, country of origin, and sourcing standards.'
  },
  {
    question: 'Do your recommendations replace veterinary care?',
    answer: 'No. Mossbark education and AI tools are informational and never replace diagnosis, emergency care, or a treatment plan from a licensed veterinarian.'
  },
  {
    question: 'How does Autoship work?',
    answer: 'Choose your delivery rhythm, save up to 15%, and adjust, pause, skip, or cancel from your account dashboard before the next order processes.'
  },
  {
    question: 'What is the return policy?',
    answer: 'Most unopened items can be returned within 30 days. If your pet refuses a food or supplement, our care team will help with an exchange or store credit under the Happiness Guarantee.'
  },
  {
    question: 'Is Mossbark veteran owned?',
    answer: 'Yes. Mossbark is built with a veteran-owned operating philosophy: service, discipline, transparency, and care for families and their animals.'
  },
  {
    question: 'Do you offer wholesale or affiliate partnerships?',
    answer: 'Yes. Veterinarians, trainers, shelters, boutiques, groomers, creators, and rescues can apply for dedicated partner programs.'
  }
];

export const articles: Article[] = [
  {
    slug: 'how-to-read-pet-food-labels',
    title: 'How to Read Pet Food Labels Without the Marketing Noise',
    description: 'A practical guide to ingredients, guaranteed analysis, AAFCO statements, and sourcing claims.',
    category: 'Nutrition',
    readTime: '7 min read',
    date: '2026-07-22',
    author: 'Mossbark Veterinary Review Board',
    hero: 'https://images.unsplash.com/photo-1494947665470-20322015e3a8?auto=format&fit=crop&w=1400&q=82',
    sections: [
      {
        heading: 'Start with the nutritional adequacy statement',
        body: 'Before claims like natural, holistic, or premium, look for the life stage and feeding purpose. A complete-and-balanced adult maintenance diet serves a different purpose than a topper or treat.'
      },
      {
        heading: 'Ingredients matter, but context matters more',
        body: 'Ingredients are listed by weight before cooking. Fresh meat contains water, while rendered meals are more concentrated. Evaluate the recipe as a whole, including digestibility, testing, sourcing, and your pet’s tolerance.'
      },
      {
        heading: 'Use the guaranteed analysis carefully',
        body: 'Moisture changes percentages. For fair comparisons between wet and dry products, convert to dry matter or ask the manufacturer for full nutrient analysis.'
      }
    ]
  },
  {
    slug: 'senior-dog-joint-support',
    title: 'Senior Dog Joint Support: Movement, Weight, and Daily Comfort',
    description: 'Evidence-informed routines for mobility, enrichment, body condition, and supplements.',
    category: 'Senior Pets',
    readTime: '6 min read',
    date: '2026-07-18',
    author: 'Mossbark Care Team',
    hero: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1400&q=82',
    sections: [
      {
        heading: 'Body condition is the highest-leverage habit',
        body: 'Excess weight increases joint load. A veterinarian can score body condition and help create a safe nutrition plan that protects muscle while reducing unnecessary calories.'
      },
      {
        heading: 'Choose low-impact movement',
        body: 'Shorter, more frequent walks, swimming, scent games, and traction-friendly flooring can support mobility without overtaxing stiff joints.'
      },
      {
        heading: 'Supplements need consistency',
        body: 'Joint-support nutrients such as omega-3 fatty acids, green-lipped mussel, glucosamine, and MSM are typically evaluated over weeks, not days. Review medications and conditions with your veterinarian first.'
      }
    ]
  },
  {
    slug: 'cat-hydration-guide',
    title: 'Cat Hydration Guide: Why Moisture Matters',
    description: 'How water intake, wet food, fountains, and litter box changes connect to feline wellbeing.',
    category: 'Cat Health',
    readTime: '5 min read',
    date: '2026-07-12',
    author: 'Mossbark Veterinary Review Board',
    hero: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1400&q=82',
    sections: [
      {
        heading: 'Cats evolved with moisture-rich prey',
        body: 'Many cats do not drink enough to offset very dry diets. Wet food, toppers, and fountains can help support total moisture intake.'
      },
      {
        heading: 'Monitor litter box patterns',
        body: 'Straining, frequent trips, blood, crying, or no urine output are urgent veterinary signs. Male cats with urinary blockage need emergency care immediately.'
      },
      {
        heading: 'Make water inviting',
        body: 'Place multiple bowls away from litter boxes, wash bowls daily, experiment with wide ceramic dishes, and consider a quiet fountain for cats who prefer moving water.'
      }
    ]
  },
  {
    slug: 'safe-seasonal-care-for-pets',
    title: 'Seasonal Pet Care: Heat, Storms, Holidays, and Allergies',
    description: 'A year-round checklist for climate, travel, paw safety, toxins, and routine preparedness.',
    category: 'Seasonal Care',
    readTime: '8 min read',
    date: '2026-07-08',
    author: 'Mossbark Education Team',
    hero: 'https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?auto=format&fit=crop&w=1400&q=82',
    sections: [
      {
        heading: 'Heat requires conservative planning',
        body: 'Avoid peak pavement temperatures, carry water, watch humidity, and learn signs of heat stress. Brachycephalic breeds and seniors need extra caution.'
      },
      {
        heading: 'Storm anxiety is easier before panic begins',
        body: 'Create a quiet safe room, use enrichment before storms arrive, and discuss severe anxiety with your veterinarian before storm season.'
      },
      {
        heading: 'Holiday routines need toxin awareness',
        body: 'Chocolate, xylitol, grapes, onions, lilies, certain essential oils, and fatty foods are common seasonal hazards. Keep poison control numbers available.'
      }
    ]
  }
];

export const healthLibrary = [
  {
    title: 'Nutrition Guides',
    description: 'Ingredient transparency, life-stage feeding, allergies, toppers, hydration, and label literacy.',
    href: '/blog/how-to-read-pet-food-labels',
    topics: ['Food labels', 'Allergies', 'Weight plans', 'Wet vs dry']
  },
  {
    title: 'Breed Guides',
    description: 'Lifestyle, grooming, enrichment, genetic predispositions, and size-specific product plans.',
    href: '/pet-health-library#breed-guides',
    topics: ['Large breeds', 'Flat-faced breeds', 'Working dogs', 'Indoor cats']
  },
  {
    title: 'Training Guides',
    description: 'Positive reinforcement routines, crate comfort, leash confidence, and enrichment plans.',
    href: '/collections/training',
    topics: ['Puppies', 'Recall', 'Loose leash', 'Enrichment']
  },
  {
    title: 'Emergency Care',
    description: 'Recognize red flags, build a go-bag, and know when to call emergency veterinary care.',
    href: '/pet-health-library#emergency-care',
    topics: ['Toxins', 'Heat stress', 'Bloat', 'Urinary blockage']
  },
  {
    title: 'Seasonal Care',
    description: 'Heat, storms, pollen, holiday hazards, travel, and cold-weather paw protection.',
    href: '/blog/safe-seasonal-care-for-pets',
    topics: ['Summer', 'Storms', 'Holidays', 'Travel']
  },
  {
    title: 'Vet Interviews',
    description: 'Short conversations with veterinarians, nutritionists, trainers, and behavior specialists.',
    href: '/blog',
    topics: ['Q&A', 'Evidence', 'Myth busting', 'Product safety']
  }
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
