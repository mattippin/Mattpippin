import { NextResponse } from 'next/server';
import { approvalQueue } from '@/lib/ai-agents';

export async function GET() {
  return NextResponse.json({ approvals: approvalQueue, count: approvalQueue.length });
}
