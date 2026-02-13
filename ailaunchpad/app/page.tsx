'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'bootcamp'>('bootcamp');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold text-white">
            🚀 AILaunchpad
          </div>
          <div className="space-x-6 text-white">
            <Link href="#how-it-works" className="hover:text-purple-300">How It Works</Link>
            <Link href="#pricing" className="hover:text-purple-300">Pricing</Link>
            <Link href="/dashboard" className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700">
              Sign In
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Live Update Badge */}
          <div className="inline-block mb-6 bg-green-500/20 border border-green-500 rounded-full px-6 py-2 text-green-300 text-sm font-semibold">
            🔥 LIVE: Platform upgraded to Claude 4.6 this weekend
          </div>

          <h1 className="text-6xl font-bold text-white mb-6">
            From IT Professional to
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              AI Engineer in 6 Months
            </span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            The only AI bootcamp that <strong>upgrades itself every week</strong>. 
            Learn on tech that's always current. Get AI-powered mentorship via WhatsApp. 
            Build portfolio projects that get you hired.
          </p>

          {/* Social Proof */}
          <div className="flex justify-center items-center gap-8 mb-12 text-gray-300">
            <div>
              <div className="text-3xl font-bold text-white">487</div>
              <div className="text-sm">Active Students</div>
            </div>
            <div className="h-12 w-px bg-gray-600"></div>
            <div>
              <div className="text-3xl font-bold text-white">68%</div>
              <div className="text-sm">Completion Rate</div>
            </div>
            <div className="h-12 w-px bg-gray-600"></div>
            <div>
              <div className="text-3xl font-bold text-white">127</div>
              <div className="text-sm">Hired in 2026</div>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Link 
              href="/onboarding" 
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition"
            >
              Start Free Assessment →
            </Link>
            <Link 
              href="#how-it-works" 
              className="border-2 border-purple-400 text-purple-300 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-purple-900/50 transition"
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* The Difference Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Why We're Different
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Self-Upgrading */}
            <div className="bg-slate-800/50 backdrop-blur p-8 rounded-xl border border-purple-500/30">
              <div className="text-4xl mb-4">🔄</div>
              <h3 className="text-xl font-bold text-white mb-3">
                Self-Upgrading Platform
              </h3>
              <p className="text-gray-300 mb-4">
                GPT-5 releases? We upgrade automatically. New framework? Updated within days. 
                You learn on tech that's MORE current than traditional bootcamps.
              </p>
              <div className="text-sm text-purple-300 font-semibold">
                ✨ Updated 8 times last month
              </div>
            </div>

            {/* AI Mentor in Pocket */}
            <div className="bg-slate-800/50 backdrop-blur p-8 rounded-xl border border-purple-500/30">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-white mb-3">
                AI Mentor in Your Pocket
              </h3>
              <p className="text-gray-300 mb-4">
                Daily WhatsApp nudges. Instant help when stuck. Celebrates your wins. 
                Feels like 1-on-1 mentorship, not another course login.
              </p>
              <div className="text-sm text-purple-300 font-semibold">
                📱 98% message open rate
              </div>
            </div>

            {/* Adaptive Learning */}
            <div className="bg-slate-800/50 backdrop-blur p-8 rounded-xl border border-purple-500/30">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-white mb-3">
                Adapts to YOU
              </h3>
              <p className="text-gray-300 mb-4">
                10 years IT experience? We skip the basics. Prefer videos? AI adjusts. 
                Struggle with Python? We add extra support.
              </p>
              <div className="text-sm text-purple-300 font-semibold">
                🧠 AI personalizes every lesson
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-4">
            Simple, Honest Pricing
          </h2>
          <p className="text-center text-gray-300 mb-12 max-w-2xl mx-auto">
            No hidden fees. No upsells. Just pick your path to an AI career.
          </p>

          {/* Pricing Toggle */}
          <div className="flex justify-center mb-12">
            <div className="bg-slate-800/50 p-2 rounded-lg inline-flex gap-2">
              <button
                onClick={() => setSelectedPlan('monthly')}
                className={`px-6 py-3 rounded-lg font-semibold transition ${
                  selectedPlan === 'monthly'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setSelectedPlan('bootcamp')}
                className={`px-6 py-3 rounded-lg font-semibold transition ${
                  selectedPlan === 'bootcamp'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Bootcamp <span className="text-xs text-purple-300 ml-1">(Save 30%)</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Monthly Plan */}
            <div className={`bg-slate-800/50 backdrop-blur p-8 rounded-xl border-2 transition ${
              selectedPlan === 'monthly' ? 'border-purple-500 scale-105' : 'border-gray-700'
            }`}>
              <div className="text-sm text-purple-400 font-semibold mb-2">FLEXIBLE</div>
              <h3 className="text-2xl font-bold text-white mb-2">Monthly</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">$97</span>
                <span className="text-gray-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Full adaptive curriculum access</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>AI mentor via WhatsApp (unlimited)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>1 project template per month</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Community access</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Weekly platform upgrades</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-500">✗</span>
                  <span className="text-gray-500">Live cohort sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-500">✗</span>
                  <span className="text-gray-500">Code reviews</span>
                </li>
              </ul>
              <Link 
                href="/onboarding?plan=monthly"
                className="block w-full text-center bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Start Monthly
              </Link>
              <p className="text-center text-sm text-gray-400 mt-4">
                Cancel anytime
              </p>
            </div>

            {/* Bootcamp Plan */}
            <div className={`bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur p-8 rounded-xl border-2 transition relative ${
              selectedPlan === 'bootcamp' ? 'border-purple-400 scale-105' : 'border-purple-700'
            }`}>
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-1 rounded-full text-sm font-bold">
                MOST POPULAR
              </div>
              <div className="text-sm text-purple-300 font-semibold mb-2">COMPLETE PROGRAM</div>
              <h3 className="text-2xl font-bold text-white mb-2">6-Month Bootcamp</h3>
              <div className="mb-2">
                <span className="text-5xl font-bold text-white">$1,997</span>
                <span className="text-gray-400"> one-time</span>
              </div>
              <div className="text-sm text-purple-300 mb-6">
                = $333/month (save $249!)
              </div>
              <ul className="space-y-3 mb-8 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span><strong>Everything in Monthly</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>All 3 portfolio projects unlocked</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Weekly live cohort sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Unlimited code reviews</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>LinkedIn & resume transformation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Job search support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Certificate of completion</span>
                </li>
              </ul>
              <Link 
                href="/onboarding?plan=bootcamp"
                className="block w-full text-center bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition"
              >
                Start Bootcamp
              </Link>
              <p className="text-center text-sm text-gray-400 mt-4">
                6 months to AI engineer
              </p>
            </div>
          </div>

          {/* Money Back Guarantee */}
          <div className="mt-12 text-center text-gray-300">
            <p className="text-lg">
              💯 <strong>30-Day Money Back Guarantee</strong> — If you're not learning faster than any course you've taken, full refund.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-20 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Your 6-Month Journey
          </h2>

          <div className="space-y-8">
            {/* Month 1-2 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                1-2
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Foundation (Months 1-2)</h3>
                <p className="text-gray-300 mb-2">
                  Python with AI assistants (Copilot/Cursor). AI fundamentals. Prompt engineering. 
                  Build your first chatbot.
                </p>
                <div className="text-sm text-purple-300">
                  ✨ Daily WhatsApp nudges keep you on track
                </div>
              </div>
            </div>

            {/* Month 3-4 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                3-4
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">AI Essentials (Months 3-4)</h3>
                <p className="text-gray-300 mb-2">
                  LLMs, RAG systems, vector databases. LangChain mastery. 
                  Build RAG-powered Q&A system.
                </p>
                <div className="text-sm text-purple-300">
                  🎯 60% complete = interview-ready skills
                </div>
              </div>
            </div>

            {/* Month 5-6 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                5-6
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Portfolio & Job Prep (Months 5-6)</h3>
                <p className="text-gray-300 mb-2">
                  Deploy 3 production projects. GitHub portfolio. Resume transformation. 
                  Interview prep. Start applying.
                </p>
                <div className="text-sm text-purple-300">
                  💼 Alumni average: $85k starting salary
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Real Transformations
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 backdrop-blur p-6 rounded-xl border border-purple-500/30">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  MR
                </div>
                <div>
                  <div className="font-bold text-white">Mike Rodriguez</div>
                  <div className="text-sm text-gray-400">IT Support → LLM Engineer</div>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                "Week 3, platform upgraded to Claude 4.6. My friend at [Competitor] waited 3 months. 
                I'm literally learning on newer tech than Stanford teaches. Worth every penny."
              </p>
              <div className="text-purple-400 text-sm font-semibold">
                Now at: TechCorp • $95k salary
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur p-6 rounded-xl border border-purple-500/30">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  SK
                </div>
                <div>
                  <div className="font-bold text-white">Sarah Kim</div>
                  <div className="text-sm text-gray-400">Sysadmin → AI Engineer</div>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                "The WhatsApp mentor is insane. 2am stuck on a bug? AI helps immediately. 
                Feels like having a senior engineer available 24/7. 68% completion rate makes sense now."
              </p>
              <div className="text-purple-400 text-sm font-semibold">
                Now at: StartupXYZ • $88k salary
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur p-12 rounded-2xl border border-purple-500/30">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Launch Your AI Career?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join 487 IT professionals learning on a platform that upgrades itself weekly. 
            Start with a free personalized assessment.
          </p>
          <Link 
            href="/onboarding"
            className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-lg text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition"
          >
            Start Free Assessment →
          </Link>
          <p className="text-sm text-gray-400 mt-4">
            No credit card required • Takes 5 minutes
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>© 2026 AILaunchpad. The self-upgrading AI career platform.</p>
          <p className="mt-2 text-sm">
            Platform last upgraded: <span className="text-purple-400">2 days ago</span> (Claude 4.6)
          </p>
        </div>
      </footer>
    </div>
  );
}
