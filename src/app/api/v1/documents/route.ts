import { NextRequest, NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';
import { DocumentType } from '@/server/db/types';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') as DocumentType | undefined;
  const docs = await LegalService.getDocuments(type);
  return NextResponse.json({
    success: true,
    data: docs,
    total: docs.length
  });
}
