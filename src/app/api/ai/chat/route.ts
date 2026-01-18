import { NextRequest, NextResponse } from "next/server";

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

// Rate limiting: track requests per user (in production, use Redis/Upstash)
const requestCounts = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 100; // requests per hour
const RATE_WINDOW = 60 * 60 * 1000; // 1 hour in ms

function checkRateLimit(userId: string): boolean {
  const now = Date.now();
  const userLimit = requestCounts.get(userId);

  if (!userLimit || now > userLimit.resetTime) {
    requestCounts.set(userId, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }

  if (userLimit.count >= RATE_LIMIT) {
    return false;
  }

  userLimit.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Get the API key from environment
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error("OPENAI_API_KEY not configured");
      return NextResponse.json(
        { error: { message: "AI service not configured" } },
        { status: 503 }
      );
    }

    // Parse the request body
    const body = await request.json();

    // Get user identifier from authorization header
    // In production, validate this against your auth system / App Store receipts
    const authHeader = request.headers.get("authorization");
    const userId = authHeader?.replace("Bearer ", "") || "anonymous";

    // Check rate limit
    if (!checkRateLimit(userId)) {
      return NextResponse.json(
        { error: { message: "Rate limit exceeded. Please try again later." } },
        { status: 429 }
      );
    }

    // Validate request has required fields
    if (!body.messages || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: { message: "Invalid request: messages array required" } },
        { status: 400 }
      );
    }

    // Forward to OpenAI
    const openAIResponse = await fetch(OPENAI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: body.model || "gpt-4o",
        messages: body.messages,
        max_tokens: Math.min(body.max_tokens || 1000, 8000), // Cap max tokens
        temperature: body.temperature,
        response_format: body.response_format,
      }),
    });

    // Handle OpenAI errors
    if (!openAIResponse.ok) {
      const errorData = await openAIResponse.json().catch(() => ({}));
      console.error("OpenAI API error:", openAIResponse.status, errorData);

      return NextResponse.json(
        { error: errorData.error || { message: "AI service error" } },
        { status: openAIResponse.status }
      );
    }

    // Return the response
    const data = await openAIResponse.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error("Proxy error:", error);
    return NextResponse.json(
      { error: { message: "Internal server error" } },
      { status: 500 }
    );
  }
}

// Health check
export async function GET() {
  return NextResponse.json({ status: "ok", service: "ai-proxy" });
}
