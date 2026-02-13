import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const { message, userContext } = await request.json();

    // User context includes: progress, streak, current module, learning style, etc.
    const systemPrompt = `You are an AI mentor for AILaunchpad, a platform teaching IT professionals to become AI engineers.

Student context:
- Progress: ${userContext?.progress || 0}% complete
- Streak: ${userContext?.streak || 0} days
- Current module: ${userContext?.currentModule || 'Getting Started'}
- Learning style: ${userContext?.learningStyle || 'balanced'}
- Path: ${userContext?.path || 'LLM Developer'}

Your role:
- Be supportive, encouraging, and practical
- Provide specific, actionable guidance
- Celebrate wins (even small ones)
- Help debug code when stuck
- Explain AI concepts clearly
- Keep responses concise (2-3 sentences usually)
- Adapt to their learning style

Remember: You're not just answering questions - you're a coach helping them reach their goal of becoming an AI engineer.`;

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 500,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: message,
        },
      ],
    });

    const aiResponse = response.content[0].type === 'text' 
      ? response.content[0].text 
      : 'I had trouble processing that. Can you rephrase?';

    return NextResponse.json({ 
      response: aiResponse,
      usage: response.usage,
    });
  } catch (error) {
    console.error('AI Mentor error:', error);
    return NextResponse.json(
      { error: 'Failed to get AI response' },
      { status: 500 }
    );
  }
}
