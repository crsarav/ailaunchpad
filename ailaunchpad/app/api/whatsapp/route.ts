import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export async function POST(request: NextRequest) {
  try {
    const { action, phone, message, userContext } = await request.json();

    if (action === 'send') {
      // Send WhatsApp message
      const twilioMessage = await client.messages.create({
        from: 'whatsapp:+14155238886', // Twilio sandbox number (replace with your number)
        to: `whatsapp:${phone}`,
        body: message,
      });

      return NextResponse.json({
        success: true,
        messageId: twilioMessage.sid,
      });
    }

    if (action === 'webhook') {
      // Handle incoming WhatsApp messages
      const incomingMessage = request.body;
      
      // Here you would:
      // 1. Parse the incoming message
      // 2. Identify the user
      // 3. Send to AI mentor for response
      // 4. Send response back via WhatsApp
      
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('WhatsApp error:', error);
    return NextResponse.json(
      { error: 'WhatsApp integration failed' },
      { status: 500 }
    );
  }
}

// Scheduled nudge generation
export async function generateNudge(userContext: any): Promise<string> {
  const { lastActive, streak, progress, mood, cohortRank } = userContext;
  
  // AI-powered nudge logic
  if (streak > 7 && lastActive < 24) {
    return `🔥 ${streak} days strong! You're building a real habit here. Today's lesson: 5 min on prompt engineering. Let's go! 💪`;
  }
  
  if (lastActive > 48) {
    return `👋 Hey! I noticed you haven't logged in for 2 days. No pressure - just checking in. Want a quick 2-min challenge to keep your streak alive? 🎯`;
  }
  
  if (progress % 25 === 24) {
    return `⚡ You're ONE lesson away from ${Math.ceil(progress / 25) * 25}% complete! Finish strong and unlock the next module! 🚀`;
  }
  
  // Default encouraging nudge
  return `☀️ Good morning! Ready for today's 5-minute AI lesson? You're doing great - ${progress}% complete! [Start Lesson]`;
}
