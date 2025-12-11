import React, { useState } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { getGeminiRecommendation } from '../services/geminiService';

export const AIRecommender: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setResponse('');
    const result = await getGeminiRecommendation(query);
    setResponse(result);
    setIsLoading(false);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 right-4 z-40 p-4 rounded-full shadow-lg transition-all duration-300 ${
            isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100 bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
        }`}
      >
        <Sparkles size={24} />
      </button>

      {/* Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white flex justify-between items-center">
            <h3 className="font-bold flex items-center gap-2"><Sparkles size={16} /> AI Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full">
              <X size={18} />
            </button>
          </div>
          
          <div className="p-4 bg-gray-50 min-h-[150px] max-h-[300px] overflow-y-auto">
             {!response && !isLoading && (
                 <p className="text-gray-500 text-sm">Not sure what to get? Tell me how you're feeling (e.g., "I need energy for a long drive").</p>
             )}
             {isLoading && (
                 <div className="flex gap-2 items-center text-indigo-600 text-sm">
                     <span className="animate-pulse">Thinking...</span>
                 </div>
             )}
             {response && (
                 <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm border border-gray-200 text-sm text-gray-800">
                     {response}
                 </div>
             )}
          </div>

          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                placeholder="Ask for suggestions..."
                className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button 
                onClick={handleAsk}
                disabled={isLoading}
                className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 disabled:opacity-50"
            >
                <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
