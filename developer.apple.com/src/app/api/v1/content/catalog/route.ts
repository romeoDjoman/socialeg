import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const filePath = path.join(process.cwd(), 'public/api/v1/content/catalog/index.html');
  if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath, 'utf8');
    return new NextResponse(data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
  return new NextResponse(JSON.stringify({ error: 'Catalog file not found' }), {
    status: 404,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
