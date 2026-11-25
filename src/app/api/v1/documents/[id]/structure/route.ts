import { NextRequest, NextResponse } from 'next/server';
import { LegalService } from '@/server/services/legal-service';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  let doc = await LegalService.getDocumentById(id);
  if (!doc) {
    doc = await LegalService.getDocumentBySlug(id);
  }

  if (!doc) {
    return NextResponse.json({ success: false, error: 'Document introuvable' }, { status: 404 });
  }

  const nodes = await LegalService.getDocumentStructure(doc.id);
  const articles = await LegalService.getArticlesByDocument(doc.id);

  return NextResponse.json({
    success: true,
    data: {
      document: doc,
      nodes,
      articlesCount: articles.length
    }
  });
}
