export const SITE = {
  name: 'Mossbark',
  legalName: 'Mossbark Pet Supply Co.',
  domain: 'https://mossbark.com',
  supportEmail: 'care@mossbark.com',
  phone: '(888) 672-2751',
  tagline: 'Better ingredients. Better products. Better lives for pets.',
  shortDescription: 'Premium organic pet supplies, nutrition, and wellness products for dogs and cats.',
  address: {
    street: '100 Evergreen Way',
    city: 'Birmingham',
    state: 'AL',
    postalCode: '35203',
    country: 'US'
  }
};

export const trustSignals = [
  'US Made',
  'Organic',
  'Vet Recommended',
  'Free Shipping $49+',
  'Money Back Guarantee',
  'Veteran Owned',
  'Cruelty Free'
];

export const primaryNav = [
  { label: 'Shop', href: '/shop' },
  { label: 'Dogs', href: '/collections/dog-food' },
  { label: 'Cats', href: '/collections/cat-food' },
  { label: 'Health Library', href: '/pet-health-library' },
  { label: 'Subscriptions', href: '/subscriptions' },
  { label: 'AI Tools', href: '/ai-tools' }
];

export const footerColumns = [
  {
    title: 'Shop',
    links: [
      { label: 'Dog Food', href: '/collections/dog-food' },
      { label: 'Cat Food', href: '/collections/cat-food' },
      { label: 'Supplements', href: '/collections/supplements' },
      { label: 'Eco Friendly', href: '/collections/eco-friendly' },
      { label: 'Gift Cards', href: '/gift-cards' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Our Mission', href: '/our-mission' },
      { label: 'Veteran Owned', href: '/veteran-owned' },
      { label: 'Wholesale', href: '/wholesale' }
    ]
  },
  {
    title: 'Help',
    links: [
      { label: 'Contact', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Order Tracking', href: '/order-tracking' },
      { label: 'Shipping', href: '/shipping' },
      { label: 'Returns', href: '/returns' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Accessibility', href: '/contact#accessibility' },
      { label: 'Cookie Preferences', href: '/privacy#cookies' }
    ]
  }
];
