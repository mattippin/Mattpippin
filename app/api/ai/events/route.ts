import { NextRequest, NextResponse } from 'next/server';
import { routeAutonomousEvent } from '@/lib/ai-agents';

export async function GET(request: NextRequest) {
  const eventType = request.nextUrl.searchParams.get('type') ?? 'trend scan';
  const workflow = routeAutonomousEvent(eventType);
  return NextResponse.json({ eventType, workflow, traceId: `mb-${Date.now()}` });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const eventType = String(body.eventType ?? body.type ?? 'trend scan');
  const workflow = routeAutonomousEvent(eventType);

  return NextResponse.json({
    accepted: true,
    eventType,
    traceId: `mb-${Date.now()}`,
    workflow,
    guardrail: workflow?.approvalGate === 'none' ? 'automated-with-logs' : `requires-${workflow?.approvalGate}-approval`
  }, { status: 202 });
}
