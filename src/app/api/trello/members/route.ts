import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // ส่งต่อไปยัง backend
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/trello/members`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend trello members error:', {
        status: response.status,
        statusText: response.statusText,
        body: errorText
      });
      return NextResponse.json(
        { error: `Backend error: ${response.status} ${response.statusText}` },
        { status: response.status }
      );
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Trello members API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch Trello members' },
      { status: 500 }
    );
  }
}