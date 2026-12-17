import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, mobile, message } = body;

    if (!name || !email || !mobile || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Using process.env directly with fallbacks from .env.example
    const apiBase = process.env.RAISUITE_API_BASE || 'https://staging-api.raihsuite.com/v1';
    const apiKey = process.env.RAISUITE_API_KEY || 'your_api_key_here';
    const tenantId = process.env.TENANT_ID || '9';

    // The logic below syncs with src/api/api.ts requirements
    const apiRes = await fetch(`${apiBase}/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-tenant-id': tenantId,
        'x-api-key': apiKey
      },
      body: JSON.stringify({ name, email, mobile, message })
    });

    const data = await apiRes.json().catch(() => ({}));

    if (!apiRes.ok) {
      console.error('External API error:', apiRes.status, data);
      return NextResponse.json(
        { error: data.message || 'External API error' },
        { status: apiRes.status }
      );
    }

    return NextResponse.json({ success: true, data });

  } catch (error) {
    console.error('Contact route error:', error);
    return NextResponse.json(
      { error: 'Server error' },
      { status: 500 }
    );
  }
}