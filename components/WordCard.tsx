import React, { useState } from 'react';
import { WordData } from '../types';
import { Play, Check, Eye, EyeOff, BookOpen, Volume2 } from 'lucide-react';
import { playTTS } from '../services/geminiService';

interface WordCardProps {
  wordData: WordData;
  onMastered: () => void;
  onNext: () => void;
  isReviewMode?: boolean;
}

export const WordCard: React.FC<WordCardProps> = ({ wordData, onMastered, onNext, isReviewMode }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlayingSentence, setIsPlayingSentence] = useState(false);
  const [isPlayingWord, setIsPlayingWord] = useState(false);

  const handlePlaySentence = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlayingSentence) return;
    setIsPlayingSentence(true);
    await playTTS(wordData.exampleSentence);
    setIsPlayingSentence(false);
  };

  const handlePlayWord = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlayingWord) return;
    setIsPlayingWord(true);
    // Play just the term
    await playTTS(wordData.term);
    setIsPlayingWord(false);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(false);
    onNext();
  };

  const handleMaster = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMastered();
  };

  // Construct image URL
  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(wordData.imagePrompt)}?width=600&height=400&nologo=true&seed=${wordData.id}`;

  return (
    <div className="w-full max-w-md mx-auto perspective-1000">
      <div 
        className="relative w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all duration-300 flex flex-col min-h-[500px]"
      >
        {/* Top Image Section */}
        <div className="h-48 w-full bg-gray-200 relative shrink-0">
          <img 
            src={imageUrl}
            alt={wordData.term}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={(e) => {
                // Fallback if AI image fails
                (e.target as HTMLImageElement).src = `https://placehold.co/600x400?text=${wordData.term}`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-4">
            <div className="flex flex-col items-start gap-1">
                <h2 className="text-4xl font-extrabold text-white capitalize drop-shadow-lg tracking-tight">{wordData.term}</h2>
                
                {/* Phonetic & Word Audio Button */}
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg hover:bg-white/30 transition cursor-pointer" onClick={handlePlayWord}>
                    <span className="text-gray-100 font-mono text-sm tracking-wide">{wordData.phonetic}</span>
                    <div className={`p-1 rounded-full ${isPlayingWord ? 'bg-indigo-400 text-white animate-pulse' : 'text-white'}`}>
                        <Volume2 size={16} />
                    </div>
                </div>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="px-4 py-3 flex justify-between items-center bg-gray-50 border-b border-gray-100 shrink-0">
           <button 
             onClick={() => setIsFlipped(!isFlipped)}
             className="flex items-center gap-2 text-indigo-600 font-medium text-sm hover:bg-indigo-50 px-3 py-2 rounded-full transition active:scale-95"
           >
             {isFlipped ? <EyeOff size={16} /> : <Eye size={16} />}
             {isFlipped ? "隐藏详情" : "显示详情"}
           </button>
           <button 
             onClick={handlePlaySentence}
             className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition shadow-sm active:scale-95 ${isPlayingSentence ? 'bg-indigo-100 text-indigo-400' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
             disabled={isPlayingSentence}
           >
             <Play size={14} fill={isPlayingSentence ? "currentColor" : "currentColor"} /> 播放例句
           </button>
        </div>

        {/* Content Section */}
        <div className="p-5 flex-grow flex flex-col gap-4 overflow-y-auto">
          
          {/* Main Definition */}
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">英文释义</span>
            <p className="text-gray-800 text-lg leading-snug font-medium mt-1">{wordData.definition}</p>
          </div>

          {isFlipped && (
            <div className="flex-grow flex flex-col gap-4 animate-fadeIn">
               {/* TV Scene */}
               <div className="bg-slate-50 p-4 rounded-xl border-l-4 border-indigo-500">
                 <div className="flex justify-between items-center mb-2">
                   <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">原声例句</span>
                   <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full truncate max-w-[150px]">{wordData.contextParams}</span>
                 </div>
                 <p className="text-gray-800 italic font-serif text-lg leading-relaxed">"{wordData.exampleSentence}"</p>
                 <p className="text-gray-500 text-sm mt-2 border-t border-gray-200 pt-2">{wordData.exampleTranslation}</p>
               </div>

               {/* Roots & Notes */}
               <div className="grid grid-cols-2 gap-3">
                 <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                   <span className="block text-xs font-bold text-orange-600 mb-1 flex items-center gap-1"><BookOpen size={12}/> 词根词缀</span>
                   <p className="text-xs text-orange-900 leading-relaxed">{wordData.roots}</p>
                 </div>
                 <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                   <span className="block text-xs font-bold text-green-600 mb-1">地道用法</span>
                   <p className="text-xs text-green-900 leading-relaxed">{wordData.usageNotes}</p>
                 </div>
               </div>
            </div>
          )}
          
          {!isFlipped && (
            <div className="flex-grow flex items-center justify-center text-gray-400 text-sm py-8">
              <span className="animate-pulse">点击 “显示详情” 查看例句与解析</span>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-gray-100 grid grid-cols-2 gap-4 shrink-0 pb-6 safe-area-pb">
          <button 
            onClick={handleMaster}
            className="flex flex-col items-center justify-center gap-1 p-3 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 active:bg-green-200 transition border border-green-200 active:scale-95 touch-manipulation"
          >
            <Check size={20} />
            <span className="text-xs font-semibold">已掌握</span>
          </button>
          
          <button 
            onClick={handleNext}
            className="flex flex-col items-center justify-center gap-1 p-3 rounded-xl bg-gray-50 text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition border border-gray-200 active:scale-95 touch-manipulation"
          >
            <span className="text-lg font-bold">→</span>
            <span className="text-xs font-semibold">下一个</span>
          </button>
        </div>
      </div>
    </div>
  );
};