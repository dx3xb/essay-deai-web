import { NextRequest, NextResponse } from 'next/server';
import { PlaywrightDeAI } from '@/lib/playwright-deai';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();
    
    if (!text || text.length === 0) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }
    
    if (text.length > 5000) {
      return NextResponse.json(
        { error: 'Text too long (max 5000 characters)' },
        { status: 400 }
      );
    }
    
    const deai = new PlaywrightDeAI();
    const result = await deai.process(text);
    
    return NextResponse.json(result);
    
  } catch (error) {
    console.error('DeAI process error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
