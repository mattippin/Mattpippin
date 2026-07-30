import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Account Dashboard',
  description: 'Mossbark account dashboard for orders, Autoship, loyalty points, wishlist, pet profiles, one-click reorder, referrals, gift cards, and support.',
  path: '/account-dashboard'
});

export default function AccountDashboardPage() {
  return (
    <>
      <PageHero eyebrow="Account Dashboard" title="Every routine in one calm place." description="Manage Autoship, track orders, update pet profiles, reorder favorites, redeem rewards, view referrals, and ask support without friction." />
      <section className="section-shell section-block dashboard-grid">
        {[
          ['Orders', 'Order #MB1048 arrives Friday. Track package, request return, download invoice.'],
          ['Autoship', 'Joint Thrive ships every 6 weeks. Next order: August 14. Skip, edit, or add bundle.'],
          ['Pet profiles', 'Maple • Senior dog • 62 lb • Mobility + coat goals. Vet notes and allergies stay visible.'],
          ['Wishlist', 'Saved products, back-in-stock alerts, price-drop notifications, and gift ideas.'],
          ['Rewards', '3,420 points available. Redeem $15, donate to rescue, or unlock bonus content.'],
          ['Referrals', '2 friends referred. Fraud-safe rewards release after qualifying shipments.']
        ].map(([title, copy]) => <article className="section-card dashboard-card" key={title}><p className="eyebrow">Customer hub</p><h2>{title}</h2><p>{copy}</p><button type="button" className="button button-secondary button-small">Manage</button></article>)}
      </section>
    </>
  );
}
