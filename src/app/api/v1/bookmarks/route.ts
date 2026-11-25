import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { articleId, notes } = body;

    if (!articleId) {
      return NextResponse.json({ success: false, error: 'Identifiant d’article requis' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: 'Article ajouté à vos favoris locaux.',
      bookmarkId: 'bmk-' + Date.now(),
      articleId,
      notes
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Requête invalide' }, { status: 400 });
  }
}
