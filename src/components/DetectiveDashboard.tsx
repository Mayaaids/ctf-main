import React, { useState, useEffect } from 'react';
import CasePopup from './CasePopup';
import dasImage from '../assets/images/das.png';

interface Case {
  id: string;
  title: string;
  narrative: string;
  difficulty: string;
  points: number;
  status: 'locked' | 'unlocked' | 'solved';
  attachments?: Array<{ type: 'link' | 'file'; name: string; url?: string }>;
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  time: string;
}

const DetectiveDashboard: React.FC = () => {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Load initial timer from localStorage (set by Chief)
  useEffect(() => {
    const savedTimer = localStorage.getItem('gameTimer');
    if (savedTimer) {
      setTimeElapsed(parseInt(savedTimer));
    }
  }, []);

  // Mock cases data
  const [cases] = useState<Case[]>([
    {
      id: '1',
      title: 'The Missing Artifact',
      narrative: 'A valuable artifact has been stolen from the museum. Security footage shows a shadowy figure entering through the ventilation system. All evidence points to an inside job. Investigate the staff records and find the connection.',
      difficulty: 'Easy',
      points: 100,
      status: 'unlocked',
      attachments: [
        { type: 'link', name: 'Security Footage', url: 'https://example.com/footage' },
        { type: 'file', name: 'Staff Records.pdf' },
      ],
    },
    {
      id: '2',
      title: 'The Encrypted Message',
      narrative: 'A series of encrypted messages have been intercepted. The pattern suggests a code-breaking challenge. Each message contains clues to the next. Start with the first message and work your way through.',
      difficulty: 'Medium',
      points: 200,
      status: 'unlocked',
      attachments: [
        { type: 'link', name: 'Message Archive', url: 'https://example.com/messages' },
      ],
    },
    {
      id: '3',
      title: 'The Network Intrusion',
      narrative: 'A sophisticated cyber attack has been detected. The attacker left behind digital fingerprints. Trace the IP addresses, analyze the logs, and identify the source of the breach.',
      difficulty: 'Hard',
      points: 300,
      status: 'locked',
      attachments: [],
    },
  ]);

  // Mock leaderboard data
  const [leaderboard] = useState<LeaderboardEntry[]>([
    { rank: 1, name: 'Detective Holmes', score: 850, time: '1:23:45' },
    { rank: 2, name: 'Detective Watson', score: 720, time: '1:45:12' },
    { rank: 3, name: 'Detective Poirot', score: 650, time: '2:10:30' },
    { rank: 4, name: 'You', score: 300, time: '2:35:20' },
    { rank: 5, name: 'Detective Marple', score: 280, time: '2:48:15' },
  ]);

  // Timer effect - syncs with Chief's countdown timer via localStorage
  useEffect(() => {
    // Initial load - get timer value from localStorage (set by Chief)
    const loadTimer = () => {
      const savedTimer = localStorage.getItem('gameTimer');
      if (savedTimer !== null) {
        const currentTime = parseInt(savedTimer);
        if (!isNaN(currentTime)) {
          setTimeElapsed(currentTime);
        }
      }
    };

    // Load immediately on mount
    loadTimer();

    // Poll localStorage for updates (Chief updates it every second when contest is running)
    // Check frequently (every 100ms) to ensure smooth countdown display
    const interval = setInterval(() => {
      loadTimer();
    }, 100);

    // Also listen for storage events (for cross-tab updates)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'gameTimer' && e.newValue !== null) {
        const currentTime = parseInt(e.newValue);
        if (!isNaN(currentTime)) {
          setTimeElapsed(currentTime);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCaseClick = (caseItem: Case) => {
    if (caseItem.status === 'unlocked') {
      setSelectedCase(caseItem);
    }
  };

  const solvedCases = cases.filter((c) => c.status === 'solved').length;
  const totalScore = cases
    .filter((c) => c.status === 'solved')
    .reduce((sum, c) => sum + c.points, 0);

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${dasImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Subtle overlay for better contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-20" />

      {/* Main Content Overlay */}
      <div className="relative w-screen h-screen flex flex-col z-10">
        {/* Top: Timer - Styled as desk clock/document */}
        <div className="bg-amber-900 bg-opacity-60 backdrop-blur-sm px-8 py-4 flex justify-center items-center border-b-4 border-amber-800 border-opacity-70 shadow-lg">
          <div className={`text-4xl font-mono font-bold text-amber-100 text-shadow-lg tracking-wider transition-all duration-500 ${
            mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          } animate-timer-glow ${timeElapsed === 0 ? 'text-red-400' : ''}`}>
            ⏱️ {formatTime(timeElapsed)}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Center: Case Files Wall - Styled as investigation board */}
          <div className="flex-1 p-8 overflow-y-auto mx-auto max-w-7xl">
            <h2 className={`text-3xl font-serif font-bold text-amber-50 mb-6 text-shadow-lg text-center transition-all duration-700 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}>
              CASE FILES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cases.map((caseItem, index) => (
                <div
                  key={caseItem.id}
                  onClick={() => handleCaseClick(caseItem)}
                  className={`relative bg-gradient-to-b from-amber-50 to-amber-100 bg-opacity-75 border-4 p-6 cursor-pointer transition-all duration-500 shadow-2xl ${
                    caseItem.status === 'locked'
                      ? 'border-gray-600 border-opacity-50 opacity-50 cursor-not-allowed'
                      : caseItem.status === 'solved'
                      ? 'border-green-600 border-opacity-70 hover:border-green-500'
                      : 'border-amber-800 border-opacity-70 hover:border-amber-900 hover:shadow-[0_0_30px_rgba(184,134,11,0.6)]'
                  } ${
                    mounted ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 rotate-2'
                  }`}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.3)',
                  }}
                >
                  {/* Paper texture */}
                  <div 
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='paper' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 100 0 L 0 0 0 100' fill='none' stroke='%23000' stroke-width='0.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23paper)'/%3E%3C/svg%3E")`,
                    }}
                  />
                  
                  {/* Pushpin effect */}
                  <div className="absolute -top-2 left-4 w-4 h-4 bg-noir-red rounded-full shadow-lg border-2 border-amber-800"></div>
                  <div className="absolute top-2 left-4 w-0.5 h-3 bg-amber-800"></div>

                  <div className="text-center relative z-10">
                    <div className="text-6xl mb-4 animate-float-gentle">
                      {caseItem.status === 'locked' ? '🔒' : caseItem.status === 'solved' ? '✅' : '📁'}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-amber-900 mb-2 text-shadow">
                      {caseItem.title}
                    </h3>
                    <p className="text-amber-700 mb-2 font-serif text-sm">
                      {caseItem.difficulty} - {caseItem.points} pts
                    </p>
                    {caseItem.status === 'solved' && (
                      <p className="text-green-600 font-bold font-serif">SOLVED</p>
                    )}
                    {caseItem.status === 'locked' && (
                      <p className="text-gray-500 font-serif">LOCKED</p>
                    )}
                  </div>

                  {/* Corner fold */}
                  <div className="absolute top-0 right-0 w-6 h-6 bg-amber-200 border-b-4 border-l-4 border-amber-600 transform rotate-45 translate-x-3 -translate-y-3 opacity-60"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel: Leaderboard - Styled as case file */}
          <div className={`w-80 bg-amber-50 bg-opacity-70 backdrop-blur-sm border-l-4 border-amber-800 border-opacity-70 p-6 overflow-y-auto shadow-2xl transition-all duration-700 ${
            mounted ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
          }`}>
            <h3 className="text-2xl font-serif font-bold text-amber-900 mb-4 text-shadow text-center border-b-2 border-amber-700 pb-2">
              LEADERBOARD
            </h3>
            <div className="bg-white bg-opacity-80 border-2 border-amber-700 border-opacity-70 shadow-inner">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-amber-800 bg-opacity-80">
                    <th className="px-2 py-2 text-amber-50 font-serif font-bold text-left">Rank</th>
                    <th className="px-2 py-2 text-amber-50 font-serif font-bold text-left">Name</th>
                    <th className="px-2 py-2 text-amber-50 font-serif font-bold text-left">Score</th>
                    <th className="px-2 py-2 text-amber-50 font-serif font-bold text-left">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry) => (
                    <tr
                      key={entry.rank}
                      className={`border-b border-amber-300 border-opacity-50 ${
                        entry.name === 'You' ? 'bg-amber-200 bg-opacity-70 font-bold' : ''
                      }`}
                    >
                      <td className="px-2 py-2 text-amber-900 font-serif">{entry.rank}</td>
                      <td className="px-2 py-2 text-amber-900 font-serif">{entry.name}</td>
                      <td className="px-2 py-2 text-amber-900 font-serif">{entry.score}</td>
                      <td className="px-2 py-2 text-amber-900 font-mono">{entry.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bottom: Stats - Styled as desk notes */}
        <div className={`bg-amber-900 bg-opacity-60 backdrop-blur-sm px-8 py-4 flex justify-around items-center border-t-4 border-amber-800 border-opacity-70 shadow-lg transition-all duration-700 ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="text-center">
            <div className="text-2xl font-serif font-bold text-amber-100 text-shadow">
              SOLVED CASES
            </div>
            <div className="text-4xl font-mono font-bold text-amber-50 mt-2">
              {solvedCases} / {cases.length}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-serif font-bold text-amber-100 text-shadow">
              TOTAL SCORE
            </div>
            <div className="text-4xl font-mono font-bold text-amber-50 mt-2">
              {totalScore}
            </div>
          </div>
        </div>
      </div>

      {/* Case Popup Modal */}
      {selectedCase && (
        <CasePopup caseData={selectedCase} onClose={() => setSelectedCase(null)} />
      )}


      <style>{`
        @keyframes timer-glow {
          0%, 100% { text-shadow: 0 0 10px rgba(245, 245, 220, 0.5), 0 0 20px rgba(184, 134, 11, 0.3); }
          50% { text-shadow: 0 0 15px rgba(245, 245, 220, 0.8), 0 0 30px rgba(184, 134, 11, 0.5); }
        }
        .animate-timer-glow {
          animation: timer-glow 2s ease-in-out infinite;
        }
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-float-gentle {
          animation: float-gentle 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default DetectiveDashboard;
