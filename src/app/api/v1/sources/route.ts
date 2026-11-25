import { NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';

export async function GET() {
  const sources = await LegalService.getSources();
  return NextResponse.json({
    success: true,
    data: sources,
    total: sources.length
  });
}
