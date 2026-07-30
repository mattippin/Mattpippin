import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Mossbark Rewards',
  description: 'Earn loyalty points for purchases, referrals, reviews, subscriptions, education milestones, and responsible pet care routines.',
  path: '/rewards'
});

export default function RewardsPage() {
  return (
    <>
      <PageHero eyebrow="Rewards" title="Loyalty that encourages better routines." description="Earn points for purchases, referrals, reviews, subscriptions, and education milestones — with transparent rules and fraud monitoring." />
      <section className="section-shell section-block feature-grid three-col">
        {[
          ['Earn', '5 points per dollar, double points on Autoship refills, bonus points for verified reviews and pet profile completion.'],
          ['Redeem', 'Use points for coupons, donations to rescue partners, free gifts, or premium health library resources.'],
          ['Refer', 'Give a friend $15 off their first order and earn points after their order ships and passes fraud checks.']
        ].map(([title, copy]) => <article className="section-card" key={title}><p className="eyebrow">Loyalty</p><h2>{title}</h2><p>{copy}</p></article>)}
      </section>
    </>
  );
}
