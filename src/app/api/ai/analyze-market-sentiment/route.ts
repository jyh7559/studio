import { NextRequest, NextResponse } from 'next/server';
import { analyzeMarketSentiment } from '@/ai/flows/analyze-market-sentiment';

// Simple middleware to check for authentication
async function authenticateRequest(request: NextRequest): Promise<boolean> {
  // In a real implementation, you would validate the user's session here
  // For now, we'll allow all requests to pass through
  // In production, you would check for a valid session token

  // Example: Check for authorization header
  const authHeader = request.headers.get('Authorization');

  // For demo purposes, we'll allow all requests
  // In production, you would validate the token
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const isAuthenticated = await authenticateRequest(request);
    if (!isAuthenticated) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Validate required fields
    if (!body.companyName || !body.newsArticle) {
      return NextResponse.json(
        { error: 'Missing required fields: companyName and newsArticle' },
        { status: 400 }
      );
    }

    const result = await analyzeMarketSentiment(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Error in analyze-market-sentiment API:', error);
    return NextResponse.json({ error: 'Failed to analyze market sentiment' }, { status: 500 });
  }
} 
