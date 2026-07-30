import { products } from './catalog';

export type PetSpecies = 'Dog' | 'Cat';
export type LifeStage = 'Puppy/Kitten' | 'Adult' | 'Senior';
export type WellnessGoal = 'Digestion' | 'Skin & coat' | 'Mobility' | 'Dental' | 'Calm' | 'Hydration';
export type UrgencyLevel = 'emergency' | 'urgent-vet' | 'routine-vet' | 'self-care';

export const veterinaryDisclaimer = 'Mossbark AI tools provide general education and shopping guidance only. They cannot diagnose, treat, prescribe, or replace care from a licensed veterinarian.';

const emergencySignals = [
  'trouble breathing',
  'difficulty breathing',
  'collapse',
  'seizure',
  'bloat',
  'bloated',
  'cannot urinate',
  'unable to urinate',
  'straining to urinate',
  'poison',
  'toxin',
  'xylitol',
  'chocolate',
  'grapes',
  'bleeding',
  'hit by car',
  'unconscious'
];

const urgentSignals = [
  'vomiting',
  'diarrhea',
  'limping',
  'not eating',
  'lethargic',
  'coughing',
  'eye injury',
  'ear infection',
  'pain',
  'itching',
  'hot spot'
];

export function buildNutritionPlan({
  species,
  stage,
  weight,
  goal,
  sensitivities
}: {
  species: PetSpecies;
  stage: LifeStage;
  weight: number;
  goal: WellnessGoal;
  sensitivities?: string;
}) {
  const normalizedGoal = goal.toLowerCase();
  const matchingProducts = products
    .map((product) => {
      let score = 0;
      if (product.petTypes.includes(species)) score += 4;
      if (stage === 'Senior' && product.categorySlugs.includes('senior-pets')) score += 4;
      if (stage === 'Puppy/Kitten' && (product.categorySlugs.includes('puppies') || product.categorySlugs.includes('kittens'))) score += 4;
      if (`${product.name} ${product.subtitle} ${product.benefits.join(' ')} ${product.categorySlugs.join(' ')}`.toLowerCase().includes(normalizedGoal)) score += 5;
      if (goal === 'Hydration' && product.slug.includes('cat-food')) score += 4;
      if (goal === 'Mobility' && product.slug.includes('joint')) score += 5;
      if (goal === 'Skin & coat' && product.slug.includes('omega')) score += 5;
      if (goal === 'Dental' && product.categorySlugs.includes('dental')) score += 5;
      if (product.subscriptionPrice) score += 1;
      return { product, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ product }) => ({ slug: product.slug, name: product.name, url: `/products/${product.slug}`, reason: product.benefits[0] }));

  const caloriesNote = species === 'Dog'
    ? `For a ${weight || 'your'} lb dog, use the food label as the starting point and adjust with your veterinarian based on body condition, activity, treats, and health status.`
    : 'For cats, prioritize total moisture intake, lean body condition, and gradual diet transitions. Ask your veterinarian before diet changes for urinary, kidney, diabetes, or GI conditions.';

  return {
    summary: `${stage} ${species.toLowerCase()} plan focused on ${goal.toLowerCase()}.`,
    caloriesNote,
    sensitivitiesNote: sensitivities?.trim()
      ? `Potential sensitivities noted: ${sensitivities}. Avoid introducing multiple new ingredients at once and document any reaction.`
      : 'No sensitivities provided. Introduce one new food, treat, or supplement at a time so changes are easy to interpret.',
    routine: [
      'Transition food products gradually over 7–10 days unless your veterinarian instructs otherwise.',
      'Keep treats below roughly 10% of daily calories unless part of a veterinary nutrition plan.',
      'Track stool quality, appetite, energy, itchiness, and body condition weekly.',
      'Use Autoship only after you confirm the product cadence matches real usage.'
    ],
    recommendations: matchingProducts,
    disclaimer: veterinaryDisclaimer
  };
}

export function buildBreedAdvice({
  breed,
  species,
  lifestyle
}: {
  breed: string;
  species: PetSpecies;
  lifestyle: 'Apartment' | 'Suburban' | 'Active trail' | 'Senior/low impact';
}) {
  const breedName = breed.trim() || (species === 'Dog' ? 'mixed-breed dog' : 'domestic cat');
  const isCat = species === 'Cat';
  const active = lifestyle === 'Active trail';
  const senior = lifestyle === 'Senior/low impact';

  return {
    title: `${breedName} care profile`,
    temperamentNote: 'Breed patterns can guide planning, but individual personality, health, training, and environment matter more than breed labels alone.',
    priorities: isCat
      ? ['Hydration and litter box monitoring', 'Vertical enrichment and scratching outlets', 'Weight management and dental routines']
      : [active ? 'Joint-safe conditioning and paw care' : 'Daily enrichment and positive reinforcement', senior ? 'Mobility, traction, and comfort' : 'Leash confidence and dental routines', 'Body condition and routine veterinary prevention'],
    productFocus: isCat
      ? ['Moisture-rich cat food', 'Dental support', 'Low-stress grooming', 'Enrichment toys']
      : ['Harness fit', 'Training treats', senior ? 'Joint support' : 'Durable toys', 'Omega coat support'],
    recommendedCadence: senior ? 'Review routines monthly and after veterinary visits.' : 'Review routines seasonally or whenever activity, weight, or appetite changes.',
    disclaimer: veterinaryDisclaimer
  };
}

export function triageSymptoms(symptoms: string) {
  const normalized = symptoms.toLowerCase();
  const emergencyMatch = emergencySignals.find((signal) => normalized.includes(signal));
  if (emergencyMatch) {
    return {
      urgency: 'emergency' as UrgencyLevel,
      headline: 'Seek emergency veterinary care now.',
      rationale: `Your description included “${emergencyMatch},” which can indicate a time-sensitive emergency.`,
      actions: ['Call the nearest emergency veterinary clinic immediately.', 'Do not wait for an online response.', 'Bring packaging/photos if toxin exposure or foreign material is possible.'],
      disclaimer: veterinaryDisclaimer
    };
  }

  const urgentMatch = urgentSignals.find((signal) => normalized.includes(signal));
  if (urgentMatch) {
    return {
      urgency: 'urgent-vet' as UrgencyLevel,
      headline: 'Contact a veterinarian promptly.',
      rationale: `Your description included “${urgentMatch}.” This may need professional assessment, especially if severe, repeated, worsening, or paired with appetite/energy changes.`,
      actions: ['Call your regular veterinarian or urgent clinic for next steps.', 'Monitor appetite, water intake, bathroom habits, energy, and pain signs.', 'Avoid giving human medication unless a veterinarian instructs you.'],
      disclaimer: veterinaryDisclaimer
    };
  }

  return {
    urgency: 'self-care' as UrgencyLevel,
    headline: 'Monitor closely and use routine veterinary guidance.',
    rationale: 'No emergency keywords were detected, but online triage can miss important context.',
    actions: ['Document symptoms, timing, food changes, and stool/urine changes.', 'Schedule a routine veterinary visit if signs persist, recur, or concern you.', 'Use Mossbark education for general wellness, not diagnosis.'],
    disclaimer: veterinaryDisclaimer
  };
}

export function buildGiftRecommendations({
  recipient,
  budget,
  style
}: {
  recipient: 'Dog parent' | 'Cat parent' | 'New puppy/kitten' | 'Senior pet family';
  budget: number;
  style: 'Practical' | 'Luxury' | 'Eco-friendly' | 'Wellness';
}) {
  const filtered = products
    .filter((product) => {
      if (recipient === 'Cat parent') return product.petTypes.includes('Cat');
      if (recipient === 'Dog parent' || recipient === 'New puppy/kitten' || recipient === 'Senior pet family') return product.petTypes.includes('Dog') || product.petTypes.includes('Cat');
      return true;
    })
    .map((product) => {
      let score = 0;
      if (product.price <= budget) score += 4;
      if (style === 'Eco-friendly' && product.categorySlugs.includes('eco-friendly')) score += 5;
      if (style === 'Wellness' && (product.categorySlugs.includes('supplements') || product.categorySlugs.includes('health'))) score += 5;
      if (style === 'Luxury' && product.price > 35) score += 3;
      if (style === 'Practical' && (product.categorySlugs.includes('cleaning') || product.subscriptionPrice)) score += 3;
      if (recipient === 'New puppy/kitten' && (product.categorySlugs.includes('puppies') || product.categorySlugs.includes('kittens'))) score += 5;
      if (recipient === 'Senior pet family' && product.categorySlugs.includes('senior-pets')) score += 5;
      return { product, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ product }) => ({ name: product.name, slug: product.slug, url: `/products/${product.slug}`, price: product.price }));

  return {
    theme: `${style} gifts for a ${recipient.toLowerCase()}`,
    budget,
    recommendations: filtered,
    wrapNote: 'Add a handwritten care card, transition note for edible products, and gift receipt for frictionless exchanges.'
  };
}
