'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';

type QuizStep = 'welcome' | 'background' | 'goals' | 'python' | 'whatsapp' | 'path' | 'payment';

export default function Onboarding() {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'bootcamp';
  
  const [step, setStep] = useState<QuizStep>('welcome');
  const [answers, setAnswers] = useState({
    background: '',
    goals: '',
    pythonLevel: '',
    name: '',
    email: '',
    phone: '',
    preferredTime: '',
  });

  const [recommendedPath, setRecommendedPath] = useState<'llm' | 'ml' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: plan,
          userEmail: answers.email,
          userName: answers.name,
          userPhone: answers.phone,
          userPath: recommendedPath === 'llm' ? 'LLM Developer' : 'ML Engineer',
        }),
      });

      const data = await response.json();
      
      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Failed to create checkout session');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Payment failed. Please try again or contact support.');
      setIsProcessing(false);
    }
  };

  const handleAnswer = (key: string, value: string) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    const steps: QuizStep[] = ['welcome', 'background', 'goals', 'python', 'whatsapp', 'path', 'payment'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1]);
    }
  };

  const analyzePath = () => {
    // Simple AI-like logic to recommend path
    const wantsQuick = answers.goals.includes('quick') || answers.goals.includes('fast');
    const hasML = answers.background.includes('data') || answers.background.includes('ml');
    
    if (wantsQuick || !hasML) {
      setRecommendedPath('llm');
    } else {
      setRecommendedPath('ml');
    }
    nextStep();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
              style={{ 
                width: `${(['welcome', 'background', 'goals', 'python', 'whatsapp', 'path', 'payment'].indexOf(step) + 1) / 7 * 100}%` 
              }}
            ></div>
          </div>
          <p className="text-gray-400 text-sm mt-2 text-center">
            Step {['welcome', 'background', 'goals', 'python', 'whatsapp', 'path', 'payment'].indexOf(step) + 1} of 7
          </p>
        </div>

        {/* Welcome */}
        {step === 'welcome' && (
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-2xl border border-purple-500/30 text-center">
            <div className="text-6xl mb-6">🚀</div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Welcome to AILaunchpad
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Let's personalize your AI career journey. This takes 5 minutes.
            </p>
            <button
              onClick={nextStep}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition"
            >
              Start Assessment →
            </button>
          </div>
        )}

        {/* Background */}
        {step === 'background' && (
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-2xl border border-purple-500/30">
            <h2 className="text-3xl font-bold text-white mb-6">
              What's your current background?
            </h2>
            <div className="space-y-4">
              {[
                { value: 'it-support', label: 'IT Support / Help Desk', emoji: '🖥️' },
                { value: 'sysadmin', label: 'System Administrator', emoji: '⚙️' },
                { value: 'developer', label: 'Software Developer', emoji: '💻' },
                { value: 'data', label: 'Data Analyst', emoji: '📊' },
                { value: 'other', label: 'Other Tech Role', emoji: '🔧' },
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => {
                    handleAnswer('background', option.value);
                    nextStep();
                  }}
                  className="w-full text-left bg-slate-700/50 hover:bg-purple-600/30 border border-gray-600 hover:border-purple-500 p-4 rounded-lg transition text-white font-semibold"
                >
                  <span className="mr-3">{option.emoji}</span>
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Goals */}
        {step === 'goals' && (
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-2xl border border-purple-500/30">
            <h2 className="text-3xl font-bold text-white mb-6">
              What's your primary goal?
            </h2>
            <div className="space-y-4">
              {[
                { value: 'career-change', label: 'Career change to AI (6-12 months)', emoji: '🎯' },
                { value: 'upskill', label: 'Add AI skills to current role (3-6 months)', emoji: '📈' },
                { value: 'startup', label: 'Build my own AI product', emoji: '🚀' },
                { value: 'freelance', label: 'Start AI consulting/freelancing', emoji: '💼' },
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => {
                    handleAnswer('goals', option.value);
                    nextStep();
                  }}
                  className="w-full text-left bg-slate-700/50 hover:bg-purple-600/30 border border-gray-600 hover:border-purple-500 p-4 rounded-lg transition text-white font-semibold"
                >
                  <span className="mr-3">{option.emoji}</span>
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Python Level */}
        {step === 'python' && (
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-2xl border border-purple-500/30">
            <h2 className="text-3xl font-bold text-white mb-6">
              How's your Python?
            </h2>
            <div className="space-y-4">
              {[
                { value: 'none', label: 'Never used it', description: 'We'll start from basics' },
                { value: 'beginner', label: 'Basic scripts', description: 'Know variables, loops, functions' },
                { value: 'intermediate', label: 'Comfortable coder', description: 'Built projects, use libraries' },
                { value: 'advanced', label: 'Python pro', description: 'OOP, async, frameworks' },
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => {
                    handleAnswer('pythonLevel', option.value);
                    nextStep();
                  }}
                  className="w-full text-left bg-slate-700/50 hover:bg-purple-600/30 border border-gray-600 hover:border-purple-500 p-4 rounded-lg transition"
                >
                  <div className="font-semibold text-white">{option.label}</div>
                  <div className="text-sm text-gray-400 mt-1">{option.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* WhatsApp */}
        {step === 'whatsapp' && (
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-2xl border border-purple-500/30">
            <h2 className="text-3xl font-bold text-white mb-4">
              Your AI Mentor in Your Pocket 💬
            </h2>
            <p className="text-gray-300 mb-6">
              Get daily nudges, instant help, and celebrations via WhatsApp. 
              98% of our students say this is the #1 feature that keeps them on track.
            </p>
            
            <div className="mb-6">
              <label className="block text-white font-semibold mb-2">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Sarah Johnson"
                className="w-full bg-slate-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                value={answers.name}
                onChange={(e) => handleAnswer('name', e.target.value)}
              />
            </div>

            <div className="mb-6">
              <label className="block text-white font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="sarah@example.com"
                className="w-full bg-slate-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                value={answers.email}
                onChange={(e) => handleAnswer('email', e.target.value)}
              />
            </div>

            <div className="mb-6">
              <label className="block text-white font-semibold mb-2">
                WhatsApp Number
              </label>
              <input
                type="tel"
                placeholder="+1 (555) 123-4567"
                className="w-full bg-slate-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                value={answers.phone}
                onChange={(e) => handleAnswer('phone', e.target.value)}
              />
              <p className="text-sm text-gray-400 mt-2">
                🔒 We'll never spam or share your number
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-white font-semibold mb-2">
                Best time for daily lessons?
              </label>
              <select
                className="w-full bg-slate-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:outline-none"
                value={answers.preferredTime}
                onChange={(e) => handleAnswer('preferredTime', e.target.value)}
              >
                <option value="">Select time...</option>
                <option value="morning">Morning (7-9 AM)</option>
                <option value="lunch">Lunch (12-1 PM)</option>
                <option value="evening">Evening (6-8 PM)</option>
                <option value="night">Night (9-11 PM)</option>
              </select>
            </div>

            <button
              onClick={analyzePath}
              disabled={!answers.name || !answers.email || !answers.phone || !answers.preferredTime}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue →
            </button>
          </div>
        )}

        {/* Recommended Path */}
        {step === 'path' && recommendedPath && (
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-2xl border border-purple-500/30">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Your Personalized Path
              </h2>
              <p className="text-gray-300">
                Based on your answers, here's what we recommend:
              </p>
            </div>

            {recommendedPath === 'llm' ? (
              <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-6 rounded-xl border border-purple-500/50 mb-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  🚀 LLM App Developer Path
                </h3>
                <p className="text-gray-300 mb-4">
                  <strong>Timeline:</strong> 3-6 months to job-ready
                </p>
                <ul className="space-y-2 text-gray-300 mb-4">
                  <li>✓ Build ChatGPT-like apps, RAG systems, AI integrations</li>
                  <li>✓ Easier entry, faster results</li>
                  <li>✓ Python intermediate level (with Copilot/Cursor)</li>
                  <li>✓ Minimal math required</li>
                  <li>✓ High demand, $70k-110k entry salary</li>
                </ul>
                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <p className="text-sm text-purple-300 font-semibold">
                    Your advantages: {answers.pythonLevel !== 'none' ? 'You know Python basics!' : 'Fresh start advantage'}
                    {' '}We'll fast-track you with AI-assisted coding.
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 p-6 rounded-xl border border-blue-500/50 mb-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  🧠 ML Engineer Path
                </h3>
                <p className="text-gray-300 mb-4">
                  <strong>Timeline:</strong> 6-12 months to job-ready
                </p>
                <ul className="space-y-2 text-gray-300 mb-4">
                  <li>✓ Train models, deep learning, custom algorithms</li>
                  <li>✓ More technical, traditional ML career</li>
                  <li>✓ Python advanced + ML frameworks</li>
                  <li>✓ Math: Statistics, linear algebra</li>
                  <li>✓ Very high demand, $90k-150k entry salary</li>
                </ul>
                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <p className="text-sm text-blue-300 font-semibold">
                    Your advantages: {answers.background.includes('data') ? 'Data background helps!' : 'Strong technical foundation'}
                    {' '}We'll build from fundamentals to advanced.
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={nextStep}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition"
            >
              Perfect! Let's Go →
            </button>

            <button
              onClick={() => setRecommendedPath(recommendedPath === 'llm' ? 'ml' : 'llm')}
              className="w-full mt-4 text-gray-400 hover:text-white transition"
            >
              Actually, show me the other path
            </button>
          </div>
        )}

        {/* Payment */}
        {step === 'payment' && (
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-2xl border border-purple-500/30">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">💳</div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Last Step: Choose Your Plan
              </h2>
            </div>

            <div className="space-y-4">
              {/* Bootcamp Plan */}
              <div className={`border-2 rounded-xl p-6 cursor-pointer transition ${
                plan === 'bootcamp' 
                  ? 'border-purple-500 bg-purple-900/30' 
                  : 'border-gray-600 bg-slate-700/30 hover:border-purple-500/50'
              }`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">6-Month Bootcamp</h3>
                    <p className="text-gray-400 text-sm">Complete program • Best value</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-white">$1,997</div>
                    <div className="text-sm text-purple-300">one-time</div>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>✓ All curriculum + 3 portfolio projects</li>
                  <li>✓ Weekly live cohort sessions</li>
                  <li>✓ Unlimited code reviews</li>
                  <li>✓ Job search support</li>
                </ul>
              </div>

              {/* Monthly Plan */}
              <div className={`border-2 rounded-xl p-6 cursor-pointer transition ${
                plan === 'monthly' 
                  ? 'border-purple-500 bg-purple-900/30' 
                  : 'border-gray-600 bg-slate-700/30 hover:border-purple-500/50'
              }`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">Monthly</h3>
                    <p className="text-gray-400 text-sm">Flexible • Cancel anytime</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-white">$97</div>
                    <div className="text-sm text-purple-300">/month</div>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>✓ Full curriculum access</li>
                  <li>✓ AI mentor via WhatsApp</li>
                  <li>✓ Community access</li>
                  <li>✓ 1 project template/month</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-slate-900/50 p-6 rounded-lg">
              <p className="text-white font-semibold mb-2">What happens next:</p>
              <ol className="space-y-2 text-gray-300 text-sm">
                <li>1️⃣ You'll get instant access to your personalized curriculum</li>
                <li>2️⃣ AI mentor sends welcome message to WhatsApp in 60 seconds</li>
                <li>3️⃣ Your first lesson unlocks (5 min to start)</li>
                <li>4️⃣ Join your cohort (next one starts Monday)</li>
              </ol>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isProcessing}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : 'Complete Enrollment →'}
            </button>

            <p className="text-center text-gray-400 text-sm mt-4">
              🔒 Secure checkout • 30-day money-back guarantee
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
