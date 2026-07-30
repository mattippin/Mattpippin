import { approvalQueue, workflows } from '@/lib/ai-agents';
import { products } from '@/lib/catalog';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Admin Dashboard',
  description: 'Mossbark admin dashboard for inventory, analytics, sales reports, customers, discounts, review moderation, CMS, product import/export, and AI approvals.',
  path: '/admin'
});

export default function AdminPage() {
  const lowStock = products.filter((product) => product.inventory < 350);
  const revenueCards = [
    ['Revenue', '$428,940', '+18.4% vs last 30 days'],
    ['Conversion rate', '6.8%', '+0.9 pp from ethical CRO tests'],
    ['Subscription attach', '41%', '+7.2% from routine builder'],
    ['Gross margin', '54.6%', 'Within owner-approved guardrails']
  ];

  return (
    <>
      <PageHero eyebrow="Admin" title="The owner cockpit for autonomous commerce." description="A single control layer for inventory, analytics, sales reports, customers, discounts, review moderation, CMS, product import/export, and AI approvals." />
      <section className="section-shell section-block kpi-grid">
        {revenueCards.map(([label, value, note]) => <article className="section-card kpi-card" key={label}><p className="eyebrow">{label}</p><strong>{value}</strong><span>{note}</span></article>)}
      </section>
      <section className="section-shell section-block admin-grid">
        <article className="section-card">
          <p className="eyebrow">Approval queue</p>
          <h2>Human judgment required</h2>
          <div className="approval-list">
            {approvalQueue.map((item) => (
              <div key={item.id}>
                <strong>{item.title}</strong>
                <span>{item.id} • {item.owner} • {item.approvalLevel} approval • Risk: {item.risk}</span>
                <p>{item.marginImpact}</p>
                <div className="button-row"><button className="button button-primary button-small" type="button">Approve</button><button className="button button-secondary button-small" type="button">Request changes</button></div>
              </div>
            ))}
          </div>
        </article>
        <article className="section-card">
          <p className="eyebrow">Inventory management</p>
          <h2>Forecasted exceptions</h2>
          {lowStock.map((product) => <div className="inventory-row" key={product.slug}><span>{product.name}</span><strong>{product.inventory} units</strong><small>Reorder recommended</small></div>)}
        </article>
        <article className="section-card">
          <p className="eyebrow">Sales reports</p>
          <h2>Revenue opportunities</h2>
          <ul className="check-list">
            <li>Bundle dog joint support with omega oil on senior collection pages.</li>
            <li>Refresh cat hydration content with internal links to wet food.</li>
            <li>Offer wholesale reorder sheet to clinics with 60+ day purchase gaps.</li>
          </ul>
        </article>
        <article className="section-card">
          <p className="eyebrow">CMS + reviews</p>
          <h2>Moderation and publishing</h2>
          <p>AI drafts product copy, blog updates, Q&A answers, email campaigns, and social posts. Medical and claim-sensitive content routes to review before publishing.</p>
        </article>
      </section>
      <section className="section-shell section-block">
        <div className="section-heading"><p className="eyebrow">Automation status</p><h2>Active workflows</h2></div>
        <div className="workflow-timeline compact-timeline">
          {workflows.slice(0, 4).map((workflow) => <article className="section-card workflow-card" key={workflow.id}><h3>{workflow.trigger}</h3><p>{workflow.description}</p><span className={`approval-badge approval-${workflow.approvalGate}`}>{workflow.approvalGate}</span></article>)}
        </div>
      </section>
    </>
  );
}
