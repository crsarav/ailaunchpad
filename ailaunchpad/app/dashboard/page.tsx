'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{role: 'user' | 'ai', message: string}>>([
    {
      role: 'ai',
      message: "👋 Hey! Welcome to your dashboard. I'm your AI mentor. How can I help you today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock user data (in production, fetch from database)
  const userData = {
    name: 'Sarah',
    progress: 67,
    streak: 15,
    level: 7,
    levelTitle: 'AI Developer',
    xp: 2850,
    xpToNextLevel: 3000,
    currentModule: 'Building RAG Systems',
    path: 'LLM Developer',
  };

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return;

    // Add user message
    const newHistory = [
      ...chatHistory,
      { role: 'user' as const, message: chatMessage },
    ];
    setChatHistory(newHistory);
    setChatMessage('');
    setIsLoading(true);

    try {
      // Call AI Mentor API
      const response = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: chatMessage,
          userContext: userData,
        }),
      });

      const data = await response.json();
      
      // Add AI response
      setChatHistory([
        ...newHistory,
        { role: 'ai' as const, message: data.response },
      ]);
    } catch (error) {
      setChatHistory([
        ...newHistory,
        { role: 'ai' as const, message: 'Sorry, I had trouble connecting. Try again?' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-gray-800 bg-slate-900/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-white">
              🚀 AILaunchpad
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/lessons" className="text-gray-300 hover:text-white">
                Lessons
              </Link>
              <Link href="/projects" className="text-gray-300 hover:text-white">
                Projects
              </Link>
              <Link href="/community" className="text-gray-300 hover:text-white">
                Community
              </Link>
              <div className="flex items-center gap-2 bg-purple-600/20 px-4 py-2 rounded-lg">
                <span className="text-white font-semibold">{userData.name}</span>
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {userData.level}
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Progress & Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Streak Card */}
            <div className="bg-gradient-to-br from-orange-600/20 to-red-600/20 backdrop-blur p-6 rounded-xl border border-orange-500/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">🔥 Streak</h3>
                <span className="text-3xl font-bold text-orange-400">{userData.streak}</span>
              </div>
              <div className="text-gray-300 text-sm mb-3">
                days • Next milestone: 30 days
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                  style={{ width: `${(userData.streak / 30) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Keep it up! Streak = habit = success
              </p>
            </div>

            {/* Level & XP */}
            <div className="bg-slate-800/50 backdrop-blur p-6 rounded-xl border border-purple-500/30">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  {userData.level}
                </div>
                <div>
                  <div className="text-white font-bold">{userData.levelTitle}</div>
                  <div className="text-gray-400 text-sm">{userData.xp} / {userData.xpToNextLevel} XP</div>
                </div>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                  style={{ width: `${(userData.xp / userData.xpToNextLevel) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-purple-300 mt-2">
                {userData.xpToNextLevel - userData.xp} XP to level 8!
              </p>
            </div>

            {/* Today's Quest */}
            <div className="bg-slate-800/50 backdrop-blur p-6 rounded-xl border border-purple-500/30">
              <h3 className="text-lg font-bold text-white mb-4">
                📋 Today's Quest
              </h3>
              <div className="bg-slate-900/50 p-4 rounded-lg mb-3">
                <div className="text-white font-semibold mb-2">
                  Debug This Code (5 min)
                </div>
                <div className="text-sm text-gray-400 mb-3">
                  Find the bug in this RAG implementation
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-400 text-sm font-semibold">+50 XP</span>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700">
                    Start
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-400">
                Complete daily quests to boost XP faster!
              </p>
            </div>

            {/* Platform Updates */}
            <div className="bg-green-900/20 backdrop-blur p-6 rounded-xl border border-green-500/30">
              <h3 className="text-lg font-bold text-white mb-3">
                ✨ Platform Updates
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">🆕</span>
                  <div>
                    <div className="text-white font-semibold">Claude 4.6 Integrated</div>
                    <div className="text-gray-400 text-xs">2 days ago</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">📚</span>
                  <div>
                    <div className="text-white font-semibold">2 New RAG Lessons Added</div>
                    <div className="text-gray-400 text-xs">5 days ago</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">🔧</span>
                  <div>
                    <div className="text-white font-semibold">Pinecone Examples Updated</div>
                    <div className="text-gray-400 text-xs">1 week ago</div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-green-300 mt-3 font-semibold">
                Your platform self-upgrades every week! 🚀
              </p>
            </div>
          </div>

          {/* Middle Column - Current Progress */}
          <div className="lg:col-span-1 space-y-6">
            {/* Progress Overview */}
            <div className="bg-slate-800/50 backdrop-blur p-6 rounded-xl border border-purple-500/30">
              <h2 className="text-2xl font-bold text-white mb-6">
                Your Progress
              </h2>

              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-semibold">Overall Completion</span>
                  <span className="text-purple-400 font-bold text-xl">{userData.progress}%</span>
                </div>
                <div className="h-4 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    style={{ width: `${userData.progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  You're in the top 15% of your cohort! 🏆
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white">Month 1-2: Foundation</span>
                    <span className="text-green-400 font-semibold">✓ Complete</span>
                  </div>
                  <div className="h-2 bg-green-600 rounded-full"></div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white">Month 3-4: AI Essentials</span>
                    <span className="text-purple-400 font-semibold">67%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-purple-500"
                      style={{ width: '67%' }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Current: {userData.currentModule}
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400">Month 5-6: Portfolio & Jobs</span>
                    <span className="text-gray-500 font-semibold">Locked</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full"></div>
                </div>
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700">
                Continue Learning →
              </button>
            </div>

            {/* Cohort Leaderboard */}
            <div className="bg-slate-800/50 backdrop-blur p-6 rounded-xl border border-purple-500/30">
              <h3 className="text-lg font-bold text-white mb-4">
                🏆 Weekly Cohort Leaderboard
              </h3>
              <div className="space-y-3">
                {[
                  { rank: 1, name: 'Mike R.', xp: 350, emoji: '🥇' },
                  { rank: 2, name: 'Alex T.', xp: 310, emoji: '🥈' },
                  { rank: 3, name: 'You', xp: 285, emoji: '🥉', highlight: true },
                  { rank: 4, name: 'Jamie L.', xp: 270, emoji: '' },
                  { rank: 5, name: 'Chris P.', xp: 265, emoji: '' },
                ].map((user) => (
                  <div
                    key={user.rank}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      user.highlight
                        ? 'bg-purple-600/30 border border-purple-500'
                        : 'bg-slate-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{user.emoji || `#${user.rank}`}</span>
                      <span className={`font-semibold ${
                        user.highlight ? 'text-white' : 'text-gray-300'
                      }`}>
                        {user.name}
                      </span>
                    </div>
                    <span className="text-purple-400 font-bold">{user.xp} XP</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-purple-300 mt-4 text-center">
                You jumped 2 spots this week! 📈
              </p>
            </div>
          </div>

          {/* Right Column - AI Mentor Chat */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-purple-500/30 h-[calc(100vh-12rem)] flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-700">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  🤖 AI Mentor
                  <span className="text-xs text-green-400 bg-green-900/30 px-2 py-1 rounded-full">
                    Online
                  </span>
                </h3>
                <p className="text-sm text-gray-400">
                  Ask me anything about your lessons!
                </p>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatHistory.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        msg.role === 'user'
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-700 text-gray-100'
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-700 text-gray-100 p-3 rounded-lg">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-gray-700">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask your AI mentor..."
                    className="flex-1 bg-slate-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isLoading || !chatMessage.trim()}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Send
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  💡 Try: "Help me debug this code" or "Explain RAG in simple terms"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
