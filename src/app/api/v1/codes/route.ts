import { NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';

export async function GET() {
  const codes = await LegalService.getDocuments('CODE');
  return NextResponse.json({
    success: true,
    data: codes,
    total: codes.length
  });
}
