import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const WaitingRoom: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Mock: Check if contest has started (in real app, this would poll backend)
    // For demo, we'll simulate it starting after 3 seconds
    const timer = setTimeout(() => {
      // In real app, check backend API
      // For now, we'll use a mock state that can be toggled
      const mockContestStarted = localStorage.getItem('contestStarted') === 'true';
      if (mockContestStarted) {
        navigate('/detective-dashboard');
      }
    }, 1000);

    // Poll every 2 seconds
    const interval = setInterval(() => {
      const mockContestStarted = localStorage.getItem('contestStarted') === 'true';
      if (mockContestStarted) {
        navigate('/detective-dashboard');
      }
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [navigate]);

  return (
    <div className="w-screen h-screen bg-noir-dark flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-serif font-bold text-noir-beige mb-8 text-shadow-lg animate-pulse-slow">
          WAITING FOR MISSION TO BEGIN...
        </h1>
        <div className="flex justify-center items-center space-x-2">
          <div className="w-3 h-3 bg-noir-red rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-noir-red rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-noir-red rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default WaitingRoom;
