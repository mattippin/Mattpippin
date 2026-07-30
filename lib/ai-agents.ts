export type HumanApprovalLevel = 'none' | 'manager' | 'owner' | 'finance';

export type Agent = {
  id: string;
  name: string;
  role: string;
  mission: string;
  tools: string[];
  guardrails: string[];
  kpis: string[];
  approvalRequiredFor: string[];
};

export type Workflow = {
  id: string;
  trigger: string;
  description: string;
  agents: string[];
  approvalGate: HumanApprovalLevel;
  outputs: string[];
};

export const agents: Agent[] = [
  {
    id: 'ceo',
    name: 'Atlas CEO Agent',
    role: 'Strategic operating system',
    mission: 'Prioritize growth opportunities, summarize risk, and turn owner goals into weekly execution plans.',
    tools: ['KPI warehouse', 'competitor monitor', 'margin simulator', 'weekly business report generator'],
    guardrails: ['No financial commitments without approval', 'No supplier contracts without owner sign-off', 'Escalate legal or medical claims'],
    kpis: ['Revenue', 'Contribution margin', 'Cash conversion cycle', 'Customer lifetime value'],
    approvalRequiredFor: ['Supplier onboarding', 'financial decisions', 'annual plans', 'headcount changes']
  },
  {
    id: 'coo',
    name: 'Fern COO Agent',
    role: 'Operations and inventory manager',
    mission: 'Forecast demand, monitor stockouts, recommend reorders, and coordinate fulfillment exceptions.',
    tools: ['Inventory API', 'ERP connector', 'shipping monitor', 'demand forecast model'],
    guardrails: ['Respect reorder budgets', 'Flag spoilage and recalls immediately', 'Require approval above PO threshold'],
    kpis: ['Stockout rate', 'Inventory turns', 'Fulfillment SLA', 'Return rate'],
    approvalRequiredFor: ['Purchase orders', 'supplier changes', 'warehouse rule changes']
  },
  {
    id: 'cmo',
    name: 'Willow CMO Agent',
    role: 'Marketing director',
    mission: 'Create campaigns, manage lifecycle messaging, coordinate affiliates, and improve acquisition efficiency.',
    tools: ['Email platform', 'SMS platform', 'ad creative generator', 'affiliate CRM', 'seasonality calendar'],
    guardrails: ['No medical claims', 'Respect consent status', 'Human approval for public launches and discounts'],
    kpis: ['MER', 'CAC', 'Email revenue', 'Referral revenue'],
    approvalRequiredFor: ['Discounts', 'paid media budgets', 'influencer contracts']
  },
  {
    id: 'merchandising',
    name: 'Cedar Merchandising Agent',
    role: 'Product and category manager',
    mission: 'Research trending products, score suppliers, write product briefs, and build bundles.',
    tools: ['Trend research', 'supplier scorecards', 'pricing engine', 'catalog CMS'],
    guardrails: ['Require evidence for claims', 'No supplier launch without QA documents', 'Maintain minimum margins'],
    kpis: ['Attach rate', 'Gross margin', 'Bundle conversion', 'Product return rate'],
    approvalRequiredFor: ['New products', 'pricing changes', 'supplier onboarding']
  },
  {
    id: 'seo',
    name: 'Moss SEO Agent',
    role: 'SEO strategist and technical auditor',
    mission: 'Monitor rankings, write education-first content, detect broken pages, and improve structured data.',
    tools: ['Rank tracker', 'Search Console', 'schema validator', 'content planner', 'page-speed auditor'],
    guardrails: ['No spam content', 'Cite veterinary or regulatory sources for health claims', 'Human review for medical advice'],
    kpis: ['Organic clicks', 'Index coverage', 'Core Web Vitals', 'Content-assisted revenue'],
    approvalRequiredFor: ['Medical content publishing', 'sitewide redirects', 'programmatic page templates']
  },
  {
    id: 'cro',
    name: 'River CRO Agent',
    role: 'Conversion optimization lead',
    mission: 'Run A/B tests, personalize landing pages, and improve funnel performance while protecting trust.',
    tools: ['Experiment platform', 'heatmaps', 'session replay', 'feature flag service'],
    guardrails: ['Do not dark-pattern users', 'Preserve accessibility', 'Pause tests harming revenue or trust'],
    kpis: ['Conversion rate', 'AOV', 'Checkout completion', 'Subscription attach rate'],
    approvalRequiredFor: ['Pricing tests', 'checkout copy tests', 'high-traffic page experiments']
  },
  {
    id: 'care',
    name: 'Sage Care Agent',
    role: 'Customer service manager',
    mission: 'Answer questions 24/7, triage order issues, summarize sentiment, and escalate sensitive cases.',
    tools: ['Helpdesk', 'order API', 'knowledge base', 'returns portal', 'review monitor'],
    guardrails: ['Never diagnose', 'Escalate safety concerns', 'Require approval for refunds over threshold'],
    kpis: ['First response time', 'CSAT', 'Resolution time', 'Refund leakage'],
    approvalRequiredFor: ['Refunds above threshold', 'chargeback responses', 'safety incidents']
  },
  {
    id: 'analytics',
    name: 'Oak Analytics Agent',
    role: 'Data analyst',
    mission: 'Unify events, detect anomalies, report KPIs, and forecast opportunities.',
    tools: ['Data warehouse', 'BI dashboards', 'anomaly detection', 'weekly reporting'],
    guardrails: ['PII minimization', 'No unsanctioned data exports', 'Maintain lineage and audit trails'],
    kpis: ['Data freshness', 'Forecast accuracy', 'Anomaly response time', 'Dashboard adoption'],
    approvalRequiredFor: ['PII exports', 'new tracking vendors', 'attribution model changes']
  }
];

export const workflows: Workflow[] = [
  {
    id: 'trend-to-product',
    trigger: 'Daily product trend scan',
    description: 'Research demand, compare supplier quality, calculate margin, create product brief, and route launch plan for approval.',
    agents: ['merchandising', 'seo', 'analytics', 'ceo'],
    approvalGate: 'owner',
    outputs: ['Product opportunity score', 'supplier scorecard', 'margin model', 'draft PDP', 'launch checklist']
  },
  {
    id: 'inventory-reorder',
    trigger: 'Forecasted stockout within 21 days',
    description: 'Forecast demand, check lead time, recommend purchase order, and queue approval if spend exceeds threshold.',
    agents: ['coo', 'analytics', 'ceo'],
    approvalGate: 'manager',
    outputs: ['Reorder recommendation', 'cash impact', 'supplier lead-time note', 'approval ticket']
  },
  {
    id: 'abandoned-cart',
    trigger: 'Cart abandoned for 45 minutes',
    description: 'Segment visitor, choose compliant email/SMS sequence, personalize product education, and suppress if consent is missing.',
    agents: ['cmo', 'cro', 'care'],
    approvalGate: 'none',
    outputs: ['Lifecycle flow', 'personalized email copy', 'SMS copy', 'coupon eligibility']
  },
  {
    id: 'seo-refresh',
    trigger: 'Keyword rank decline or content freshness threshold',
    description: 'Audit search intent, improve article structure, validate schema, and route veterinary sections for review.',
    agents: ['seo', 'analytics', 'care'],
    approvalGate: 'manager',
    outputs: ['Content brief', 'updated FAQ schema', 'internal links', 'review notes']
  },
  {
    id: 'pricing-optimization',
    trigger: 'Margin or conversion anomaly detected',
    description: 'Model price elasticity, competitor price, inventory position, and recommend bounded price changes.',
    agents: ['merchandising', 'cro', 'analytics', 'ceo'],
    approvalGate: 'finance',
    outputs: ['Price recommendation', 'margin impact', 'risk assessment', 'approval task']
  },
  {
    id: 'review-sentiment',
    trigger: 'New review or support sentiment anomaly',
    description: 'Classify feedback, summarize product issues, route safety concerns, and suggest merchandising or content fixes.',
    agents: ['care', 'merchandising', 'analytics'],
    approvalGate: 'manager',
    outputs: ['Sentiment report', 'quality alert', 'FAQ update', 'customer follow-up draft']
  }
];

export function routeAutonomousEvent(eventType: string) {
  const normalized = eventType.toLowerCase();

  if (normalized.includes('stock') || normalized.includes('inventory')) {
    return workflows.find((workflow) => workflow.id === 'inventory-reorder');
  }

  if (normalized.includes('cart')) {
    return workflows.find((workflow) => workflow.id === 'abandoned-cart');
  }

  if (normalized.includes('price') || normalized.includes('margin')) {
    return workflows.find((workflow) => workflow.id === 'pricing-optimization');
  }

  if (normalized.includes('review') || normalized.includes('sentiment')) {
    return workflows.find((workflow) => workflow.id === 'review-sentiment');
  }

  if (normalized.includes('seo') || normalized.includes('rank')) {
    return workflows.find((workflow) => workflow.id === 'seo-refresh');
  }

  return workflows.find((workflow) => workflow.id === 'trend-to-product');
}

export const approvalQueue = [
  {
    id: 'APR-1042',
    title: 'Approve 600-unit reorder for Joint Thrive Senior Chews',
    owner: 'Fern COO Agent',
    risk: 'Low',
    marginImpact: '+$18.4k projected contribution',
    approvalLevel: 'manager'
  },
  {
    id: 'APR-1043',
    title: 'Review proposed price test on Clean Paw Wipes',
    owner: 'River CRO Agent',
    risk: 'Medium',
    marginImpact: '+2.1% AOV model, requires checkout guardrail',
    approvalLevel: 'finance'
  },
  {
    id: 'APR-1044',
    title: 'Vet-review hydration article update before publishing',
    owner: 'Moss SEO Agent',
    risk: 'Medical claims',
    marginImpact: 'Content-assisted subscription lift forecast +0.6%',
    approvalLevel: 'manager'
  }
];
