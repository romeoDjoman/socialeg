import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const filePath = path.join(
    process.cwd(),
    'public/sfss.cdn-apple.com/v6.beta/s',
    ...slug
  );

  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath);
    return new NextResponse(data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  return new NextResponse(JSON.stringify({ error: 'Symbol not found' }), {
    status: 404,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
