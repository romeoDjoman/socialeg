import { NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';

export async function GET() {
  const decisions = await LegalService.getJurisprudence();
  return NextResponse.json({
    success: true,
    data: decisions,
    total: decisions.length
  });
}
