import { NextResponse } from 'next/server';
import { agents, workflows } from '@/lib/ai-agents';

export async function GET() {
  return NextResponse.json({
    name: 'Mossbark Autonomous Commerce OS',
    architecture: 'modular-agent-ecosystem',
    principles: ['event-driven', 'API-first', 'observable', 'approval-gated', 'privacy-aware', 'human-safe'],
    agents,
    workflows
  });
}
