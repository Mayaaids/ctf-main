import React, { useState } from 'react';

interface Attachment {
  type: 'link' | 'file';
  name: string;
  url?: string;
}

interface CasePopupProps {
  caseData: {
    id: string;
    title: string;
    narrative: string;
    attachments?: Attachment[];
  };
  onClose: () => void;
}

const CasePopup: React.FC<CasePopupProps> = ({ caseData, onClose }) => {
  const [hintRequested, setHintRequested] = useState(false);
  const [showHintModal, setShowHintModal] = useState(false);
  const [flag, setFlag] = useState('');
  const [submissionMessage, setSubmissionMessage] = useState('');

  const handleRequestHint = () => {
    setShowHintModal(true);
  };

  const confirmHint = () => {
    setShowHintModal(false);
    setHintRequested(true);
    // In real app, this would reduce points
  };

  const handleSubmitFlag = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, this would validate the flag
    if (flag.trim()) {
      setSubmissionMessage('Flag submitted! (This is a demo - flag validation not implemented)');
      setTimeout(() => {
        setSubmissionMessage('');
        setFlag('');
      }, 3000);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80"
      onClick={onClose}
    >
      <div 
        className="bg-noir-brown border-4 border-noir-red max-w-4xl w-full max-h-[90vh] overflow-y-auto m-4 shadow-[0_0_50px_rgba(139,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-noir-red p-6 flex justify-between items-center">
          <h2 className="text-3xl font-serif font-bold text-noir-beige text-shadow-lg">
            {caseData.title}
          </h2>
          <button
            onClick={onClose}
            className="text-noir-beige hover:text-white text-3xl font-bold w-10 h-10 flex items-center justify-center hover:bg-noir-red-light transition-colors"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Narrative */}
          <div>
            <h3 className="text-xl font-serif font-bold text-noir-beige mb-4 text-shadow">
              Case Narrative
            </h3>
            <p className="text-noir-beige-dark leading-relaxed text-lg whitespace-pre-wrap">
              {caseData.narrative}
            </p>
          </div>

          {/* Attachments */}
          {caseData.attachments && caseData.attachments.length > 0 && (
            <div>
              <h3 className="text-xl font-serif font-bold text-noir-beige mb-4 text-shadow">
                Attachments
              </h3>
              <div className="space-y-3">
                {caseData.attachments.map((attachment, index) => (
                  <div
                    key={index}
                    className="bg-noir-dark border-2 border-noir-red p-4 hover:border-noir-red-light transition-colors"
                  >
                    {attachment.type === 'link' ? (
                      <a
                        href={attachment.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-noir-beige hover:text-noir-red-light flex items-center gap-2 text-lg"
                      >
                        <span>🔗</span>
                        <span className="underline">{attachment.name}</span>
                        <span className="text-sm">(External Link)</span>
                      </a>
                    ) : (
                      <div className="text-noir-beige flex items-center gap-2 text-lg">
                        <span>📎</span>
                        <span>{attachment.name}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hint Box */}
          <div className="bg-amber-50 bg-opacity-70 backdrop-blur-sm border-4 border-amber-800 border-opacity-70 p-6 shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-amber-900 mb-4 text-shadow border-b-2 border-amber-700 pb-2">
              HINT BOX
            </h3>
            <div className="bg-white bg-opacity-80 border-2 border-amber-700 border-opacity-70 p-4 mb-4 min-h-[120px] shadow-inner" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='lines' width='100' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 0 19 L 100 19' fill='none' stroke='%23e5e5e5' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23lines)'/%3E%3C/svg%3E")`,
            }}>
              {hintRequested ? (
                <p className="text-amber-900 leading-relaxed font-serif text-sm">
                  Hint: Look for patterns in the evidence. Sometimes the answer is hidden in plain sight. Check timestamps, look for anomalies, and cross-reference all available data.
                </p>
              ) : (
                <p className="text-amber-700 text-center flex items-center justify-center h-full font-serif italic text-sm">
                  No hints requested yet
                </p>
              )}
            </div>
            <button
              onClick={handleRequestHint}
              disabled={hintRequested}
              className="bg-amber-800 text-amber-50 font-serif font-bold py-3 px-6 hover:bg-amber-900 hover:shadow-lg transition-all duration-300 active:scale-95 border-2 border-amber-900 disabled:opacity-50 disabled:cursor-not-allowed w-full"
            >
              REQUEST HINT
            </button>
          </div>

          {/* Flag Submission Box */}
          <div className="bg-noir-dark border-4 border-noir-red p-6 shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-noir-beige mb-4 text-shadow border-b-2 border-noir-red pb-2">
              SUBMIT FLAG
            </h3>
            <form onSubmit={handleSubmitFlag} className="space-y-4">
              <div>
                <label className="block text-noir-beige mb-2 font-serif font-bold">
                  Flag:
                </label>
                <input
                  type="text"
                  value={flag}
                  onChange={(e) => setFlag(e.target.value)}
                  className="w-full bg-noir-brown border-2 border-noir-red text-noir-beige px-4 py-3 focus:outline-none focus:border-noir-red-light focus:ring-2 focus:ring-noir-red font-serif"
                  placeholder="Enter your flag here..."
                  required
                />
              </div>
              {submissionMessage && (
                <div className="bg-green-900 bg-opacity-70 border-2 border-green-600 p-3 text-green-100 font-serif text-sm">
                  {submissionMessage}
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-noir-red text-noir-beige font-serif font-bold py-3 px-6 hover:bg-noir-red-light hover:shadow-lg transition-all duration-300 active:scale-95 border-2 border-noir-red-light"
              >
                SUBMIT FLAG
              </button>
            </form>
          </div>

          {/* Close Button */}
          <div className="flex justify-end pt-4">
            <button
              onClick={onClose}
              className="bg-noir-red text-noir-beige font-serif font-bold px-8 py-3 hover:bg-noir-red-light hover:shadow-[0_0_20px_rgba(139,0,0,0.6)] transition-all duration-300"
            >
              CLOSE CASE FILE
            </button>
          </div>
        </div>
      </div>

      {/* Hint Confirmation Modal */}
      {showHintModal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-90"
          onClick={() => setShowHintModal(false)}
        >
          <div
            className="bg-amber-50 bg-opacity-95 border-4 border-amber-800 border-opacity-70 p-8 max-w-md w-full shadow-[0_0_50px_rgba(184,134,11,0.7)] backdrop-blur-sm"
            onClick={(e) => e.stopPropagation()}
            style={{
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            }}
          >
            <h3 className="text-2xl font-serif font-bold text-amber-900 mb-4 text-shadow">
              Confirm Hint Request
            </h3>
            <p className="text-amber-700 mb-6 text-lg font-serif">
              Using a hint will reduce points. Proceed?
            </p>
            <div className="flex gap-4">
              <button
                onClick={confirmHint}
                className="flex-1 bg-amber-800 text-amber-50 font-serif font-bold py-3 hover:bg-amber-900 transition-all duration-300 border-2 border-amber-900"
              >
                YES, PROCEED
              </button>
              <button
                onClick={() => setShowHintModal(false)}
                className="flex-1 bg-white border-2 border-amber-800 text-amber-900 font-serif font-bold py-3 hover:bg-amber-100 transition-all duration-300"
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

export default CasePopup;

