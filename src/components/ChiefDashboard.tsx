import React, { useState, useEffect } from 'react';
import chiefImage from '../assets/images/chief.png';

interface Case {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  points: number;
  flag: string;
  attachmentType?: 'file' | 'link';
  attachmentName?: string;
  attachmentUrl?: string;
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  time: string;
}

const ChiefDashboard: React.FC = () => {
  // Timer state - countdown mode (initialize from localStorage for cross-tab sync)
  const getInitialTimer = () => {
    const savedTimer = localStorage.getItem('gameTimer');
    return savedTimer ? parseInt(savedTimer) : 0;
  };
  const getInitialRunning = () => {
    return localStorage.getItem('timerRunning') === 'true';
  };
  const getInitialContestStarted = () => {
    return localStorage.getItem('contestStarted') === 'true';
  };

  const [contestStarted, setContestStarted] = useState(getInitialContestStarted);
  const [timerRunning, setTimerRunning] = useState(getInitialRunning);
  const [timerSeconds, setTimerSeconds] = useState(getInitialTimer); // Remaining time in seconds
  const [cases, setCases] = useState<Case[]>([
    { 
      id: '1', 
      title: 'The Missing Artifact', 
      description: 'A valuable artifact has been stolen from the museum.',
      difficulty: 'Easy', 
      points: 100,
      flag: 'artifact_found_2024',
      attachmentType: 'link',
      attachmentName: 'Security Footage',
      attachmentUrl: 'https://example.com/footage',
    },
    { 
      id: '2', 
      title: 'The Encrypted Message', 
      description: 'A series of encrypted messages have been intercepted.',
      difficulty: 'Medium', 
      points: 200,
      flag: 'decrypted_solution',
      attachmentType: 'link',
      attachmentName: 'Message Archive',
      attachmentUrl: 'https://example.com/messages',
    },
    { 
      id: '3', 
      title: 'The Network Intrusion', 
      description: 'A sophisticated cyber attack has been detected.',
      difficulty: 'Hard', 
      points: 300,
      flag: 'attacker_identified',
    },
  ]);
  const [showAddCaseModal, setShowAddCaseModal] = useState(false);
  const [newCase, setNewCase] = useState<{
    title: string;
    description: string;
    points: number;
    flag: string;
    attachmentType: 'file' | 'link';
    attachmentName: string;
    attachmentUrl: string;
    attachmentFile: File | null;
  }>({
    title: '',
    description: '',
    points: 100,
    flag: '',
    attachmentType: 'link',
    attachmentName: '',
    attachmentUrl: '',
    attachmentFile: null,
  });

  // Mock leaderboard data
  const [leaderboard] = useState<LeaderboardEntry[]>([
    { rank: 1, name: 'Detective Holmes', score: 850, time: '1:23:45' },
    { rank: 2, name: 'Detective Watson', score: 720, time: '1:45:12' },
    { rank: 3, name: 'Detective Poirot', score: 650, time: '2:10:30' },
    { rank: 4, name: 'Detective Marple', score: 580, time: '2:48:15' },
    { rank: 5, name: 'Detective Columbo', score: 520, time: '3:12:45' },
  ]);

  // Timer effect - countdown updates localStorage
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    
    if (timerRunning && contestStarted && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          const newTime = Math.max(0, prev - 1);
          // Update localStorage immediately so user side stays in sync (works across tabs)
          localStorage.setItem('gameTimer', newTime.toString());
          if (newTime === 0) {
            setTimerRunning(false);
            setContestStarted(false);
            localStorage.setItem('timerRunning', 'false');
            localStorage.setItem('contestStarted', 'false');
          }
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, contestStarted]);

  // Save timer state to localStorage whenever it changes (for initial set and manual changes)
  useEffect(() => {
    localStorage.setItem('gameTimer', timerSeconds.toString());
    localStorage.setItem('timerRunning', timerRunning.toString());
    localStorage.setItem('contestStarted', contestStarted.toString());
  }, [timerSeconds, timerRunning, contestStarted]);

  const handleStartContest = () => {
    if (timerSeconds > 0) {
      setContestStarted(true);
      setTimerRunning(true);
      localStorage.setItem('contestStarted', 'true');
      localStorage.setItem('timerRunning', 'true');
    } else {
      alert('Please set a timer duration before starting the contest');
    }
  };

  const handleEndContest = () => {
    setContestStarted(false);
    setTimerRunning(false);
    localStorage.setItem('contestStarted', 'false');
    localStorage.setItem('timerRunning', 'false');
  };

  const handleAddTime = (minutes: number) => {
    const secondsToAdd = minutes * 60;
    setTimerSeconds((prev) => {
      const newTime = prev + secondsToAdd;
      localStorage.setItem('gameTimer', newTime.toString());
      return newTime;
    });
  };

  const handleSetTime = (minutes: number) => {
    const seconds = minutes * 60;
    setTimerSeconds(seconds);
    localStorage.setItem('gameTimer', seconds.toString());
  };

  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAddCase = () => {
    // Validate required fields
    if (!newCase.title.trim()) {
      alert('Please enter a Title');
      return;
    }
    if (!newCase.flag.trim()) {
      alert('Please enter a Flag');
      return;
    }

    // Determine difficulty based on points
    let difficulty = 'Easy';
    if (newCase.points >= 300) {
      difficulty = 'Hard';
    } else if (newCase.points >= 150) {
      difficulty = 'Medium';
    }

    // Create case with all form data
    const caseToAdd: Case = {
      id: Date.now().toString(),
      title: newCase.title.trim(),
      description: newCase.description.trim(),
      difficulty: difficulty,
      points: parseInt(newCase.points.toString()) || 100,
      flag: newCase.flag.trim(),
      attachmentType: newCase.attachmentType,
      attachmentName: newCase.attachmentName.trim() || undefined,
      attachmentUrl: newCase.attachmentUrl.trim() || undefined,
    };

    // Add to cases list
    setCases([...cases, caseToAdd]);

    // Reset form
    setNewCase({
      title: '',
      description: '',
      points: 100,
      flag: '',
      attachmentType: 'link',
      attachmentName: '',
      attachmentUrl: '',
      attachmentFile: null,
    });

    // Close modal and show success
    setShowAddCaseModal(false);
    alert(`Case "${caseToAdd.title}" uploaded to database successfully!`);
  };

  const handleRemoveCase = (id: string) => {
    if (window.confirm('Are you sure you want to remove this case?')) {
      setCases(cases.filter((c) => c.id !== id));
    }
  };

  const handleDownloadCSV = () => {
    // Mock CSV download - in real app, this would fetch from backend
    const csvContent = 'Rank,Detective Name,Score,Time\n1,Detective Holmes,850,1:23:45\n2,Detective Watson,720,1:45:12\n3,Detective Poirot,650,2:10:30';
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leaderboard.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${chiefImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Subtle overlay for better contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-20" />

      {/* Main Content Overlay */}
      <div className="relative w-screen h-screen flex flex-col z-10">
        {/* Header */}
        <div className="bg-amber-900 bg-opacity-60 backdrop-blur-sm px-8 py-6 border-b-4 border-amber-800 border-opacity-70 shadow-lg">
          <h1 className="text-4xl font-serif font-bold text-amber-100 text-shadow-lg text-center">
            CHIEF DASHBOARD - ADMIN CONTROL
          </h1>
        </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Timer Control Section */}
          <div className="bg-amber-50 bg-opacity-70 backdrop-blur-sm border-4 border-amber-800 border-opacity-70 p-6 shadow-2xl">
            <h2 className="text-3xl font-serif font-bold text-amber-900 mb-4 text-shadow">
              COUNTDOWN TIMER CONTROL
            </h2>
            <div className="space-y-4">
              {/* Timer Display */}
              <div className="bg-white bg-opacity-80 border-2 border-amber-700 border-opacity-70 p-6 text-center shadow-inner">
                <div className={`text-5xl font-mono font-bold mb-2 ${timerSeconds === 0 && contestStarted ? 'text-red-600' : 'text-amber-900'}`}>
                  {formatTime(timerSeconds)}
                </div>
                <div className="text-amber-700 text-sm font-serif">
                  Status: <span className={contestStarted ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                    {contestStarted ? 'CONTEST RUNNING' : 'CONTEST STOPPED'}
                  </span>
                </div>
              </div>

              {/* Manual Time Setting */}
              <div className="bg-white bg-opacity-60 border-2 border-amber-700 border-opacity-50 p-4">
                <h3 className="text-lg font-serif font-bold text-amber-900 mb-3">Set Initial Time (Minutes):</h3>
                <div className="flex gap-3 items-center">
                  <input
                    type="number"
                    id="time-input"
                    min="0"
                    step="1"
                    placeholder="Enter minutes"
                    className="flex-1 bg-white border-2 border-amber-700 border-opacity-70 text-amber-900 px-4 py-2 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 font-serif"
                  />
                  <button
                    onClick={() => {
                      const input = document.getElementById('time-input') as HTMLInputElement;
                      const minutes = parseInt(input?.value || '0') || 0;
                      if (minutes >= 0) {
                        handleSetTime(minutes);
                        input.value = '';
                      }
                    }}
                    className="bg-blue-600 text-white font-serif font-bold py-2 px-6 hover:bg-blue-700 transition-all duration-300 active:scale-95"
                  >
                    SET TIME
                  </button>
                </div>
              </div>

              {/* Main Contest Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={handleStartContest}
                  disabled={contestStarted || timerSeconds === 0}
                  className="bg-green-600 text-white font-serif font-bold py-4 px-6 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 active:scale-95 text-lg"
                >
                  START THE CONTEST
                </button>
                <button
                  onClick={handleEndContest}
                  disabled={!contestStarted}
                  className="bg-red-600 text-white font-serif font-bold py-4 px-6 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 active:scale-95 text-lg"
                >
                  END THE CONTEST
                </button>
                <button
                  onClick={() => handleAddTime(1)}
                  disabled={contestStarted}
                  className="bg-amber-800 text-amber-50 font-serif font-bold py-4 px-6 hover:bg-amber-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 active:scale-95 text-lg border-2 border-amber-900"
                >
                  ADD TIME (+1 MIN)
                </button>
              </div>
            </div>
          </div>

          {/* Case Management Section */}
          <div className="bg-amber-50 bg-opacity-70 backdrop-blur-sm border-4 border-amber-800 border-opacity-70 p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-serif font-bold text-amber-900 text-shadow">
                CASE MANAGEMENT
              </h2>
              <button
                onClick={() => setShowAddCaseModal(true)}
                className="bg-amber-800 text-amber-50 font-serif font-bold px-6 py-3 hover:bg-amber-900 hover:shadow-lg transition-all duration-300 active:scale-95 border-2 border-amber-900"
              >
                + ADD CASE
              </button>
            </div>
            
            <div className="space-y-3">
              {cases.length === 0 ? (
                <p className="text-amber-700 text-center py-8 font-serif">No cases added yet</p>
              ) : (
                cases.map((caseItem) => (
                  <div
                    key={caseItem.id}
                    className="bg-white bg-opacity-80 border-2 border-amber-700 border-opacity-70 p-4 hover:border-amber-800 transition-colors shadow-inner"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-amber-900 text-shadow mb-1">
                          {caseItem.title}
                        </h3>
                        <p className="text-amber-700 font-serif text-sm mb-1">
                          {caseItem.difficulty} - {caseItem.points} points
                        </p>
                        {caseItem.description && (
                          <p className="text-amber-600 font-serif text-xs italic mb-2">
                            {caseItem.description.substring(0, 100)}{caseItem.description.length > 100 ? '...' : ''}
                          </p>
                        )}
                        <div className="flex gap-4 text-xs text-amber-600 font-serif">
                          {caseItem.attachmentType && <span>Attachment: {caseItem.attachmentType === 'link' ? 'Link' : 'File'}</span>}
                          {caseItem.flag && <span>Flag: Set</span>}
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveCase(caseItem.id)}
                        className="bg-red-600 text-white font-serif font-bold px-4 py-2 hover:bg-red-700 transition-all duration-300 active:scale-95 ml-4"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Leaderboard Section */}
          <div className="bg-amber-50 bg-opacity-70 backdrop-blur-sm border-4 border-amber-800 border-opacity-70 p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-serif font-bold text-amber-900 text-shadow">
                LEADERBOARD
              </h2>
              <button
                onClick={handleDownloadCSV}
                className="bg-amber-800 text-amber-50 font-serif font-bold px-6 py-2 hover:bg-amber-900 hover:shadow-lg transition-all duration-300 active:scale-95 border-2 border-amber-900"
              >
                📥 DOWNLOAD CSV
              </button>
            </div>
            <div className="bg-white bg-opacity-80 border-2 border-amber-700 border-opacity-70 shadow-inner">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-amber-800 bg-opacity-80">
                    <th className="px-4 py-3 text-amber-50 font-serif font-bold text-left">Rank</th>
                    <th className="px-4 py-3 text-amber-50 font-serif font-bold text-left">Detective Name</th>
                    <th className="px-4 py-3 text-amber-50 font-serif font-bold text-left">Score</th>
                    <th className="px-4 py-3 text-amber-50 font-serif font-bold text-left">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((entry) => (
                    <tr
                      key={entry.rank}
                      className="border-b border-amber-300 border-opacity-50 hover:bg-amber-100 hover:bg-opacity-50"
                    >
                      <td className="px-4 py-3 text-amber-900 font-serif font-bold">{entry.rank}</td>
                      <td className="px-4 py-3 text-amber-900 font-serif">{entry.name}</td>
                      <td className="px-4 py-3 text-amber-900 font-serif">{entry.score}</td>
                      <td className="px-4 py-3 text-amber-900 font-mono">{entry.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      </div>

      {/* Add Case Modal - Comprehensive Form */}
      {showAddCaseModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 overflow-y-auto p-4"
          onClick={() => setShowAddCaseModal(false)}
        >
          <div
            className="bg-amber-50 bg-opacity-95 backdrop-blur-sm border-4 border-amber-800 border-opacity-70 p-8 max-w-3xl w-full shadow-[0_0_50px_rgba(184,134,11,0.7)] my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-3xl font-serif font-bold text-amber-900 mb-6 text-shadow text-center">
              INJECT NEW PROBLEM
            </h3>
            
            <div className="space-y-6 max-h-[80vh] overflow-y-auto pr-2">
              {/* TITLE */}
              <div>
                <label className="block text-amber-900 mb-2 font-serif font-bold text-lg">
                  TITLE
                </label>
                <input
                  type="text"
                  value={newCase.title}
                  onChange={(e) => setNewCase({ ...newCase, title: e.target.value })}
                  className="w-full bg-white bg-opacity-90 border-2 border-amber-700 border-opacity-70 text-amber-900 px-4 py-3 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 font-serif"
                  placeholder="e.g. The Fibonacci Stack"
                  required
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="block text-amber-900 mb-2 font-serif font-bold text-lg">
                  DESCRIPTION
                </label>
                <textarea
                  value={newCase.description}
                  onChange={(e) => setNewCase({ ...newCase, description: e.target.value })}
                  className="w-full bg-white bg-opacity-90 border-2 border-amber-700 border-opacity-70 text-amber-900 px-4 py-3 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 font-serif resize-y min-h-[120px]"
                  placeholder="Problem details..."
                />
              </div>

              {/* POINTS */}
              <div>
                <label className="block text-amber-900 mb-2 font-serif font-bold text-lg">
                  POINTS
                </label>
                <input
                  type="number"
                  value={newCase.points}
                  onChange={(e) => setNewCase({ ...newCase, points: parseInt(e.target.value) || 0 })}
                  className="w-full bg-white bg-opacity-90 border-2 border-amber-700 border-opacity-70 text-amber-900 px-4 py-3 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 font-serif"
                  placeholder="Enter points (e.g., 100)"
                  min="0"
                  required
                />
              </div>

              {/* FLAG */}
              <div className="border-t-2 border-amber-700 border-opacity-50 pt-4">
                <label className="block text-amber-900 mb-2 font-serif font-bold text-lg">
                  FLAG <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={newCase.flag}
                  onChange={(e) => setNewCase({ ...newCase, flag: e.target.value })}
                  className="w-full bg-white bg-opacity-90 border-2 border-amber-700 border-opacity-70 text-amber-900 px-4 py-3 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 font-serif"
                  placeholder="Enter the flag for this case"
                  required
                />
              </div>

              {/* UPLOAD FILE OR LINK */}
              <div className="border-t-2 border-amber-700 border-opacity-50 pt-4">
                <h4 className="text-xl font-serif font-bold text-amber-900 mb-4">
                  ATTACHMENT (Optional)
                </h4>
                <div className="space-y-4">
                  {/* Attachment Type Selection */}
                  <div>
                    <label className="block text-amber-900 mb-3 font-serif font-bold">
                      Attachment Type:
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="attachmentType"
                          value="link"
                          checked={newCase.attachmentType === 'link'}
                          onChange={(e) => setNewCase({ ...newCase, attachmentType: e.target.value as 'file' | 'link' })}
                          className="mr-2 w-4 h-4 text-amber-800 focus:ring-amber-600"
                        />
                        <span className="text-amber-900 font-serif">Upload Link</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="attachmentType"
                          value="file"
                          checked={newCase.attachmentType === 'file'}
                          onChange={(e) => setNewCase({ ...newCase, attachmentType: e.target.value as 'file' | 'link' })}
                          className="mr-2 w-4 h-4 text-amber-800 focus:ring-amber-600"
                        />
                        <span className="text-amber-900 font-serif">Upload File</span>
                      </label>
                    </div>
                  </div>

                  {/* Attachment Name */}
                  <div>
                    <label className="block text-amber-900 mb-2 font-serif">
                      Attachment Name
                    </label>
                    <input
                      type="text"
                      value={newCase.attachmentName}
                      onChange={(e) => setNewCase({ ...newCase, attachmentName: e.target.value })}
                      className="w-full bg-white bg-opacity-90 border-2 border-amber-700 border-opacity-70 text-amber-900 px-4 py-3 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 font-serif"
                      placeholder="e.g., Evidence File.pdf or Evidence Link"
                    />
                  </div>

                  {/* Link URL (only show if link type) */}
                  {newCase.attachmentType === 'link' && (
                    <div>
                      <label className="block text-amber-900 mb-2 font-serif">
                        Link URL
                      </label>
                      <input
                        type="url"
                        value={newCase.attachmentUrl}
                        onChange={(e) => setNewCase({ ...newCase, attachmentUrl: e.target.value })}
                        className="w-full bg-white bg-opacity-90 border-2 border-amber-700 border-opacity-70 text-amber-900 px-4 py-3 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 font-serif"
                        placeholder="https://example.com/file.pdf"
                      />
                    </div>
                  )}

                  {/* File Upload (only show if file type) */}
                  {newCase.attachmentType === 'file' && (
                    <div>
                      <label htmlFor="case-file-upload" className="block text-amber-900 mb-2 font-serif font-bold">
                        Upload File:
                      </label>
                      <input
                        id="case-file-upload"
                        type="file"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setNewCase({ 
                              ...newCase, 
                              attachmentName: file.name,
                              attachmentFile: file
                            });
                            // In a real app, you would upload the file to a server here
                          }
                        }}
                        className="w-full bg-white bg-opacity-90 border-2 border-amber-700 border-opacity-70 text-amber-900 px-4 py-3 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 font-serif file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-serif file:bg-amber-800 file:text-amber-50 hover:file:bg-amber-900"
                      />
                      {newCase.attachmentFile && (
                        <p className="mt-2 text-sm text-amber-700 font-serif">
                          Selected: {newCase.attachmentName} ({(newCase.attachmentFile.size / 1024).toFixed(2)} KB)
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleAddCase}
                className="flex-1 bg-green-600 text-white font-serif font-bold py-4 text-lg hover:bg-green-700 transition-all duration-300 border-2 border-green-700"
              >
                UPLOAD TO DATABASE
              </button>
              <button
                type="button"
                onClick={() => setShowAddCaseModal(false)}
                className="flex-1 bg-white bg-opacity-80 border-2 border-amber-800 text-amber-900 font-serif font-bold py-4 hover:bg-amber-100 transition-all duration-300"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChiefDashboard;
