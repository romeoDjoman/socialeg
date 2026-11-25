import { NextRequest, NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const article = await LegalService.getArticleById(id);

  if (!article) {
    return NextResponse.json({ success: false, error: 'Article introuvable' }, { status: 404 });
  }

  const doc = await LegalService.getDocumentById(article.documentId);

  return NextResponse.json({
    success: true,
    data: {
      ...article,
      document: doc
    }
  });
}
