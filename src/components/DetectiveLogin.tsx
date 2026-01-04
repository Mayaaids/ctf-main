import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import detImage from '../assets/images/det.jpg';

const DetectiveLogin: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    college: '',
    username: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Store in sessionStorage
    sessionStorage.setItem('detectiveData', JSON.stringify({
      fullName: form.fullName,
      college: form.college,
      username: form.username,
    }));

    // Delay navigation for visual feedback
    setTimeout(() => {
      navigate('/waiting-room');
    }, 500);
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${detImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Subtle dark overlay for better contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-30" />

      {/* Main form container - styled as case file on desk */}
      <div className="relative w-screen h-screen flex items-center justify-center p-8">
        <div
          className={`relative bg-gradient-to-b from-amber-50 via-amber-100 to-amber-50 border-4 border-amber-800 p-10 shadow-2xl max-w-lg w-full transition-all duration-700 ${
            mounted ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 rotate-1'
          }`}
          style={{
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(139, 0, 0, 0.1)',
          }}
        >
          {/* Paper texture overlay */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='paper' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 100 0 L 0 0 0 100' fill='none' stroke='%23000' stroke-width='0.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23paper)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Red pushpin - like in the case file */}
          <div className="absolute -top-2 left-8 w-4 h-4 bg-noir-red rounded-full shadow-lg border-2 border-amber-800"></div>
          <div className="absolute top-2 left-8 w-0.5 h-3 bg-amber-800"></div>

          {/* Case file header */}
          <div className="relative mb-6 pb-4 border-b-2 border-amber-700">
            <div className="text-xs font-mono text-amber-900 opacity-60 mb-1 tracking-widest uppercase">
              Case File #001
            </div>
            <h1
              className={`text-3xl font-serif font-bold text-amber-900 text-shadow transition-all duration-700 ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              DETECTIVE LOGIN
            </h1>
            <div className="text-xs font-mono text-amber-700 mt-2 italic">
              Confidential Investigation Form
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div className={`transition-all duration-700 delay-100 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <label className="block text-amber-900 mb-2 font-serif text-sm font-semibold">
                Full Name
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full bg-white border-2 border-amber-700 text-amber-900 px-4 py-2.5 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 focus:shadow-lg transition-all duration-300 font-serif"
                placeholder="Enter your full name"
                style={{ boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)' }}
                required
              />
            </div>

            <div className={`transition-all duration-700 delay-200 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <label className="block text-amber-900 mb-2 font-serif text-sm font-semibold">
                College Name
              </label>
              <input
                type="text"
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
                className="w-full bg-white border-2 border-amber-700 text-amber-900 px-4 py-2.5 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 focus:shadow-lg transition-all duration-300 font-serif"
                placeholder="Enter your college name"
                style={{ boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)' }}
                required
              />
            </div>

            <div className={`transition-all duration-700 delay-300 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <label className="block text-amber-900 mb-2 font-serif text-sm font-semibold">
                Detective Username
              </label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full bg-white border-2 border-amber-700 text-amber-900 px-4 py-2.5 focus:outline-none focus:border-amber-900 focus:ring-2 focus:ring-amber-600 focus:shadow-lg transition-all duration-300 font-serif"
                placeholder="Choose a username"
                style={{ boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)' }}
                required
              />
            </div>

            <div className={`pt-4 transition-all duration-700 delay-400 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-800 text-amber-50 font-serif font-bold text-lg py-3 px-6 hover:bg-amber-900 hover:shadow-lg transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group border-2 border-amber-900"
                style={{ boxShadow: '0 4px 6px rgba(0,0,0,0.3)' }}
              >
                <span className="relative z-10">{isSubmitting ? 'PROCESSING...' : 'ENTER INVESTIGATION'}</span>
                <div className="absolute inset-0 bg-amber-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
            </div>
          </form>

          {/* Red stamp - bottom right */}
          <div className="absolute bottom-6 right-6 text-noir-red text-xs font-mono font-bold opacity-50 transform rotate-12 border-2 border-noir-red px-2 py-1 bg-white bg-opacity-80">
            CLASSIFIED
          </div>

          {/* Corner fold effect - top right */}
          <div className="absolute top-0 right-0 w-8 h-8 bg-amber-200 border-b-4 border-l-4 border-amber-600 transform rotate-45 translate-x-4 -translate-y-4 opacity-60"></div>

          {/* Typed text lines effect - subtle */}
          <div className="absolute bottom-20 left-10 right-10 h-px bg-amber-300 opacity-20"></div>
          <div className="absolute bottom-16 left-10 right-16 h-px bg-amber-300 opacity-20"></div>
        </div>
      </div>
    </div>
  );
};

export default DetectiveLogin;
