import { PageHero } from '@/components/PageHero';
import { agents, workflows } from '@/lib/ai-agents';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'AI Command Center',
  description: 'Mossbark autonomous AI-agent ecosystem for ecommerce operations, inventory, marketing, SEO, CRO, customer service, analytics, and human approval gates.',
  path: '/ai-command-center'
});

export default function AICommandCenterPage() {
  return (
    <>
      <PageHero
        eyebrow="Autonomous commerce OS"
        title="AI that operates the business — with human judgment where it matters."
        description="Mossbark is designed as a modular, event-driven agent ecosystem that researches, writes, forecasts, supports, optimizes, and escalates sensitive actions for approval."
        primaryCta={{ label: 'View admin dashboard', href: '/admin' }}
        secondaryCta={{ label: 'Read architecture', href: '/api/ai/agents' }}
      />
      <section className="section-shell section-block">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">Agent ecosystem</p><h2>Specialized agents, shared guardrails.</h2><p>Each agent has scoped tools, KPIs, logs, approval rules, and a single operating objective: improve customer trust and lifetime value.</p></div>
          <div className="toolbar-badges"><span>API-first</span><span>Event-driven</span><span>Observable</span><span>Approval-gated</span></div>
        </div>
        <div className="agent-grid">
          {agents.map((agent) => (
            <article className="section-card agent-card" key={agent.id}>
              <p className="eyebrow">{agent.role}</p>
              <h2>{agent.name}</h2>
              <p>{agent.mission}</p>
              <h3>Tools</h3>
              <div className="pill-list compact-pills">{agent.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              <h3>Approval required for</h3>
              <ul className="check-list">{agent.approvalRequiredFor.map((rule) => <li key={rule}>{rule}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell section-block">
        <div className="section-heading"><p className="eyebrow">Event workflows</p><h2>Always learning. Never unchecked.</h2></div>
        <div className="workflow-timeline">
          {workflows.map((workflow) => (
            <article key={workflow.id} className="section-card workflow-card">
              <span className={`approval-badge approval-${workflow.approvalGate}`}>{workflow.approvalGate === 'none' ? 'No approval' : `${workflow.approvalGate} approval`}</span>
              <h3>{workflow.trigger}</h3>
              <p>{workflow.description}</p>
              <div className="workflow-meta"><strong>Agents:</strong> {workflow.agents.join(', ')}</div>
              <div className="pill-list compact-pills">{workflow.outputs.map((output) => <span key={output}>{output}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell section-block feature-grid three-col">
        {[
          ['Sensitive action gates', 'Pricing changes, refunds, supplier onboarding, public medical content, purchase orders, and financial decisions require human approval levels.'],
          ['Observability', 'Every event, agent decision, source, prompt, tool call, and approval is logged with trace IDs, cost, latency, outcome, and rollback path.'],
          ['Integrations', 'Designed for Shopify/headless commerce, CRM, ERP, accounting, shipping, analytics, experimentation, helpdesk, email, SMS, affiliate, and warehouse APIs.']
        ].map(([title, copy]) => <article className="section-card" key={title}><h2>{title}</h2><p>{copy}</p></article>)}
      </section>
    </>
  );
}
