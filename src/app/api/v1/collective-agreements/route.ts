import { NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';

export async function GET() {
  const agreements = await LegalService.getDocuments('CONVENTION_COLLECTIVE');
  return NextResponse.json({
    success: true,
    data: agreements,
    total: agreements.length
  });
}
