import React, { useState, useEffect } from 'react';
import { WordData } from '../types';
import { Play, Volume2 } from 'lucide-react';
import { playTTS } from '../services/geminiService';

interface ListeningGameProps {
  word: WordData;
  onResult: (correct: boolean) => void;
}

const DISTRACTORS = [
  "cinematic shot of a busy new york street intersection",
  "peaceful japanese garden with cherry blossoms",
  "futuristic sci-fi city skyline at night with neon lights",
  "cozy coffee shop interior with warm lighting",
  "dramatic mountain landscape with stormy clouds",
  "minimalist modern office workspace with a laptop",
  "close up of a delicious pepperoni pizza",
  "golden retriever dog playing in a park",
  "sunny tropical beach with palm trees and blue water",
  "vintage library filled with old books"
];

export const ListeningGame: React.FC<ListeningGameProps> = ({ word, onResult }) => {
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  
  const [options, setOptions] = useState<string[]>([]);
  const [correctIndex, setCorrectIndex] = useState(0);

  useEffect(() => {
    // Randomize correct position
    const idx = Math.floor(Math.random() * 4);
    setCorrectIndex(idx);
    
    // Pick 3 unique distractors
    const shuffledDistractors = [...DISTRACTORS].sort(() => 0.5 - Math.random()).slice(0, 3);
    
    const newOptions = Array(4).fill(null).map((_, i) => {
      if (i === idx) return word.imagePrompt;
      return shuffledDistractors.pop() || "abstract art";
    });
    setOptions(newOptions);
    
    // Auto play audio on mount
    handlePlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word]);

  const handlePlay = async () => {
    if (playing) return;
    setPlaying(true);
    await playTTS(word.exampleSentence);
    setPlaying(false);
  };

  const handleSelect = (index: number) => {
    if (selected !== null) return; // Prevent multi-select
    setSelected(index);
    
    const isCorrect = index === correctIndex;
    setTimeout(() => {
        onResult(isCorrect);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-5 min-h-[500px] flex flex-col">
      <h3 className="text-xl font-bold text-gray-800 mb-2">听音辨词</h3>
      <p className="text-gray-500 text-sm mb-6">听录音，选出对应的场景图。</p>

      {/* Audio Trigger */}
      <button 
        onClick={handlePlay}
        className={`w-full py-8 rounded-xl flex flex-col items-center justify-center gap-3 transition mb-8 active:scale-95 touch-manipulation ${playing ? 'bg-indigo-50 border-2 border-indigo-200' : 'bg-gray-50 border-2 border-dashed border-gray-300 hover:border-indigo-400 hover:bg-indigo-50'}`}
      >
        <div className={`p-4 rounded-full ${playing ? 'bg-indigo-600 text-white animate-pulse' : 'bg-white text-indigo-600 shadow-sm'}`}>
          <Volume2 size={32} />
        </div>
        <span className="font-medium text-gray-600">{playing ? "播放中..." : "点击重听"}</span>
      </button>

      {/* Image Grid */}
      <div className="grid grid-cols-2 gap-4 flex-grow pb-4">
        {options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === correctIndex;
            let borderClass = "border-transparent";
            
            if (selected !== null) {
                if (isCorrect) borderClass = "border-green-500 ring-2 ring-green-200";
                else if (isSelected) borderClass = "border-red-500 ring-2 ring-red-200";
                else borderClass = "opacity-50 grayscale";
            }

            // Using Pollinations for meaningful distractors too
            const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(opt)}?width=200&height=200&nologo=true&seed=${idx}`;

            return (
                <button 
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    className={`relative rounded-xl overflow-hidden aspect-square border-4 transition-all duration-300 group ${borderClass} active:scale-95 touch-manipulation`}
                    disabled={selected !== null}
                >
                    <img 
                        src={imageUrl}
                        alt="Scene option" 
                        loading="lazy"
                        className="w-full h-full object-cover"
                    />
                    {selected !== null && isCorrect && (
                        <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                            <div className="bg-white p-2 rounded-full shadow-lg">
                                <Play size={20} className="fill-green-600 text-green-600" />
                            </div>
                        </div>
                    )}
                </button>
            );
        })}
      </div>
    </div>
  );
};