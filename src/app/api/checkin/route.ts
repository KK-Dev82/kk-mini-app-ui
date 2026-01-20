import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // ดึง token จาก cookie
    const token = request.cookies.get('backend_token')?.value;
    
    console.log('Checkin request:', {
      body,
      token: token ? 'present' : 'missing',
      url: `${process.env.NEXT_PUBLIC_API_URL}/checkin`
    });
    
    // ส่งต่อไปยัง backend
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/checkin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
      },
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend error response:', {
        status: response.status,
        statusText: response.statusText,
        body: errorText
      });
      return NextResponse.json(
        { error: `Backend error: ${response.status} ${response.statusText}`, details: errorText },
        { status: response.status }
      );
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Checkin API error:', error);
    return NextResponse.json(
      { error: 'Checkin failed' },
      { status: 500 }
    );
  }
}