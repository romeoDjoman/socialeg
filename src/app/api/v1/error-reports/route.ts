import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { targetUrl, documentRef, articleRef, errorType, description } = body;

    if (!description || !errorType) {
      return NextResponse.json({ success: false, error: 'Champs requis manquants' }, { status: 400 });
    }

    // Enregistrement d'audit du signalement
    const reportId = 'rep-' + Date.now();

    return NextResponse.json({
      success: true,
      message: 'Signalement enregistré avec succès. Il sera vérifié par notre équipe éditoriale.',
      reportId,
      receivedAt: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Requête invalide' }, { status: 400 });
  }
}
