import { NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';

export async function GET() {
  const topics = await LegalService.getThematics();
  return NextResponse.json({
    success: true,
    data: topics,
    total: topics.length
  });
}
