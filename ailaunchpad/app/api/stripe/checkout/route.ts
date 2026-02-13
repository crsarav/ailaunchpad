import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-11-20.acacia',
});

export async function POST(request: NextRequest) {
  try {
    const { plan, userEmail, userName, userPhone, userPath } = await request.json();

    // Simple: Use price_data instead of pre-created prices
    const session = await stripe.checkout.sessions.create({
      mode: plan === 'monthly' ? 'subscription' : 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: plan === 'monthly' ? 'AILaunchpad Monthly' : 'AILaunchpad 6-Month Bootcamp',
              description: plan === 'monthly' 
                ? 'Full curriculum access with AI mentor'
                : 'Complete 6-month program with live sessions',
            },
            ...(plan === 'monthly' 
              ? { recurring: { interval: 'month' } }
              : {}
            ),
            unit_amount: plan === 'monthly' ? 9700 : 199700, // $97 or $1,997
          },
          quantity: 1,
        },
      ],
      // Optional: pre-fill customer email
      ...(userEmail && { customer_email: userEmail }),
      success_url: `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/onboarding?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Stripe error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
