import { NextRequest, NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';
import { DocumentType, LegalStatus } from '@/server/db/types';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  const docType = (searchParams.get('type') as DocumentType | 'ALL') || 'ALL';
  const status = (searchParams.get('status') as LegalStatus | 'ALL') || 'ALL';
  const page = parseInt(searchParams.get('page') || '1', 10);
  const pageSize = parseInt(searchParams.get('pageSize') || '15', 10);

  const results = await LegalService.search(q, { docType, status }, page, pageSize);

  return NextResponse.json({
    success: true,
    data: results,
    timestamp: new Date().toISOString()
  });
}
