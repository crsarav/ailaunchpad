'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function Success() {
  const searchParams = useSearchParams();
  const canceled = searchParams.get('canceled');

  if (canceled) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur p-8 rounded-2xl border border-yellow-500/30 text-center">
          <div className="text-6xl mb-4">🤔</div>
          <h1 className="text-2xl font-bold text-white mb-4">Payment Canceled</h1>
          <p className="text-gray-300 mb-6">
            No worries! When you're ready, come back and we'll be here.
          </p>
          <Link
            href="/onboarding"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700"
          >
            Try Again
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gradient-to-br from-green-900/30 to-purple-900/30 backdrop-blur p-8 md:p-12 rounded-2xl border border-green-500/30">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="inline-block mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
              <div className="relative bg-green-500 rounded-full p-6">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            🎉 Welcome to AILaunchpad!
          </h1>
          
          <p className="text-xl text-gray-300 mb-2">
            Payment confirmed • You're in!
          </p>
        </div>

        {/* What's Next */}
        <div className="bg-slate-900/50 p-6 rounded-xl mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            What Happens Next
          </h2>
          
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                1
              </div>
              <div>
                <div className="text-white font-semibold mb-1">Access Dashboard (Right Now!)</div>
                <div className="text-gray-300 text-sm">
                  Click below to start your AI journey
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                2
              </div>
              <div>
                <div className="text-white font-semibold mb-1">Start First Lesson (5 min)</div>
                <div className="text-gray-300 text-sm">
                  Your personalized curriculum is ready
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                3
              </div>
              <div>
                <div className="text-white font-semibold mb-1">AI Mentor Intro (Today)</div>
                <div className="text-gray-300 text-sm">
                  Your WhatsApp mentor will introduce themselves
                </div>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                4
              </div>
              <div>
                <div className="text-white font-semibold mb-1">Join Cohort (Monday)</div>
                <div className="text-gray-300 text-sm">
                  Weekly live sessions start next Monday
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-4">
          <Link
            href="/dashboard"
            className="block w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg text-lg font-semibold text-center hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition"
          >
            Start Learning Now →
          </Link>

          <div className="text-center">
            <p className="text-gray-400 text-sm mb-2">
              Refer a friend and get 1 month free
            </p>
            <Link
              href="/?ref=success"
              className="text-purple-400 hover:text-purple-300 font-semibold text-sm"
            >
              Share AILaunchpad →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
