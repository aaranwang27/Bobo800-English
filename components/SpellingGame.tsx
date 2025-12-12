import React, { useState } from 'react';
import { WordData } from '../types';

interface SpellingGameProps {
  word: WordData;
  onResult: (correct: boolean) => void;
}

export const SpellingGame: React.FC<SpellingGameProps> = ({ word, onResult }) => {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Mask the word in the sentence. Basic replace, case insensitive.
  const parts = word.exampleSentence.split(new RegExp(`(${word.term})`, 'gi'));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;
    setSubmitted(true);
    const correct = input.trim().toLowerCase() === word.term.toLowerCase();
    
    setTimeout(() => {
        onResult(correct);
    }, 2000);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-6 min-h-[450px] flex flex-col justify-center">
      <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">拼写填空</h3>
      
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8 relative">
        <div className="absolute -top-3 left-4 bg-slate-200 text-slate-600 px-2 py-1 text-[10px] font-bold uppercase rounded tracking-wider">
            {word.contextParams}
        </div>
        <p className="text-lg text-gray-800 font-medium leading-relaxed font-serif text-center">
            {parts.map((part, i) => {
                if (part.toLowerCase() === word.term.toLowerCase()) {
                    return <span key={i} className="inline-block w-20 border-b-2 border-indigo-400 mx-1 align-bottom"></span>;
                }
                return <span key={i}>{part}</span>;
            })}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
            <label className="block text-xs font-bold text-gray-400 mb-1 uppercase text-center">输入缺失的单词</label>
            <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className={`w-full text-center text-xl p-3 border-2 rounded-xl outline-none transition appearance-none
                    ${submitted 
                        ? (input.toLowerCase() === word.term.toLowerCase() ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') 
                        : 'border-gray-200 focus:border-indigo-500'
                    }`}
                placeholder="..."
                autoFocus
                autoComplete="off"
                autoCapitalize="off"
                disabled={submitted}
            />
        </div>
        
        {!submitted && (
            <button 
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 active:bg-indigo-800 transition active:scale-95 touch-manipulation"
            >
                检查答案
            </button>
        )}

        {submitted && (
            <div className={`text-center font-bold text-lg animate-bounce ${input.toLowerCase() === word.term.toLowerCase() ? 'text-green-600' : 'text-red-600'}`}>
                {input.toLowerCase() === word.term.toLowerCase() ? '完美！' : `正确答案：${word.term}`}
            </div>
        )}
      </form>
    </div>
  );
};