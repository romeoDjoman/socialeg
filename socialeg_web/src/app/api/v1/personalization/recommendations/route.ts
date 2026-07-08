import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    data: {
      recommendations: [
        { id: "wwdc2026-258" },
        { id: "wwdc2026-269" },
        { id: "wwdc2026-320" },
        { id: "wwdc2026-8002" },
        { id: "wwdc2026-8102" },
        { id: "wwdc2026-375" },
        { id: "wwdc2026-315" },
        { id: "wwdc2026-8103" }
      ]
    }
  });
}
