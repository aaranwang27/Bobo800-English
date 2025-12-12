import React, { useState, useEffect } from 'react';
import { 
  WordData, 
  AppMode, 
  INITIAL_B2_WORDS, 
  UserProgress, 
  MistakeRecord 
} from './types';
import { generateWordDetails, getTodayString } from './services/geminiService';
import { WordCard } from './components/WordCard';
import { ListeningGame } from './components/ListeningGame';
import { SpellingGame } from './components/SpellingGame';
import { ScenarioPractice } from './components/ScenarioPractice';
import { Brain, Zap, AlertCircle, CheckCircle } from 'lucide-react';

const STORAGE_KEY = 'cinevocab_progress_v1';

export default function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.DASHBOARD);
  const [progress, setProgress] = useState<UserProgress>({
    masteredIds: [],
    mistakes: [],
    lastReviewDate: '',
  });
  
  // Learning Session State
  const [currentQueue, setCurrentQueue] = useState<string[]>([]);
  const [currentWord, setCurrentWord] = useState<WordData | null>(null);
  const [loadingWord, setLoadingWord] = useState(false);
  const [sessionStep, setSessionStep] = useState<'card' | 'quiz'>('card');
  const [quizType, setQuizType] = useState<'listening' | 'spelling'>('listening');

  // Load Progress on Mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  // Save Progress on Change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  // Check for Forced Review
  const pendingMistakes = progress.mistakes.filter(
    // Simple logic: If it's in the list, it needs review. 
    // In a real app, we might check timestamps.
    // Prompt says: "Daily mandatory review of yesterday's mistakes".
    // For demo, we just treat all mistakes as pending until fixed.
    m => !progress.masteredIds.includes(m.wordId)
  );
  
  const needsReview = pendingMistakes.length > 0;

  const startLearning = async (reviewMode = false) => {
    let queue: string[] = [];
    
    if (reviewMode) {
      // Review mistake words
      // Fix: explicit casting to prevent unknown[] error in strict TS environments
      queue = Array.from(new Set(pendingMistakes.map(m => m.wordId)));
      setMode(AppMode.REVIEW);
    } else {
      // New words
      queue = INITIAL_B2_WORDS.filter(w => !progress.masteredIds.includes(w.toLowerCase()));
      setMode(AppMode.LEARN);
    }

    if (queue.length === 0) {
      alert("词库已全部掌握，太棒了！");
      setMode(AppMode.DASHBOARD);
      return;
    }

    setCurrentQueue(queue);
    loadNextWord(queue[0]);
  };

  const loadNextWord = async (wordTerm: string) => {
    setLoadingWord(true);
    setSessionStep('card'); // Reset to card view
    
    // In a real app, we'd have a DB. Here we check if we already have it in memory or fetch AI
    // For this demo, we ALWAYS fetch fresh AI data to show off the capabilities, 
    // but in prod you would cache this.
    const details = await generateWordDetails(wordTerm);
    
    if (details) {
      setCurrentWord(details);
    } else {
      // Handle error or skip
      alert(`无法加载单词：${wordTerm}`);
      handleNext();
    }
    setLoadingWord(false);
  };

  const handleNext = () => {
    if (!currentQueue.length || !currentWord) {
        setMode(AppMode.DASHBOARD);
        return;
    }

    // Logic: Card -> Quiz -> Next Word
    if (sessionStep === 'card') {
        setSessionStep('quiz');
        setQuizType(Math.random() > 0.5 ? 'listening' : 'spelling');
    } else {
        // Move to next word in queue
        const nextQueue = currentQueue.slice(1);
        setCurrentQueue(nextQueue);
        if (nextQueue.length > 0) {
            loadNextWord(nextQueue[0]);
        } else {
            // Session complete
            setMode(AppMode.DASHBOARD);
        }
    }
  };

  const handleMastered = () => {
    if (!currentWord) return;
    
    // Add to mastered
    setProgress(prev => ({
      ...prev,
      masteredIds: [...prev.masteredIds, currentWord.id],
      // Remove from mistakes if it was there
      mistakes: prev.mistakes.filter(m => m.wordId !== currentWord.id)
    }));

    // Move next immediately
    const nextQueue = currentQueue.slice(1);
    setCurrentQueue(nextQueue);
    if (nextQueue.length > 0) {
        loadNextWord(nextQueue[0]);
    } else {
        setMode(AppMode.DASHBOARD);
    }
  };

  const handleQuizResult = (correct: boolean) => {
    if (!currentWord) return;

    if (!correct) {
      // Add to mistakes
      setProgress(prev => ({
        ...prev,
        mistakes: [
            ...prev.mistakes.filter(m => m.wordId !== currentWord.id), // prevent dupes
            {
                wordId: currentWord.id,
                timestamp: Date.now(),
                type: quizType
            }
        ]
      }));
      // Force user to see card again? Or just continue.
      // Let's just continue but mark it.
      alert(`已加入错题本，明天记得复习！`);
    } else {
        // If in Review Mode and got it right, maybe ask if they want to Master it?
        // For flow simplicity, we just move on.
    }
    
    // Proceed to next word
    const nextQueue = currentQueue.slice(1);
    setCurrentQueue(nextQueue);
    if (nextQueue.length > 0) {
        loadNextWord(nextQueue[0]);
    } else {
        setMode(AppMode.DASHBOARD);
    }
  };

  // --- Renderers ---

  if (mode === AppMode.DASHBOARD) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <header className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2 flex items-center justify-center gap-2">
                <Brain className="text-indigo-600" size={32} /> BoBo
            </h1>
            <p className="text-gray-500 text-sm">像追剧一样学英语 · B2 进阶</p>
        </header>

        <div className="w-full max-w-md grid gap-4">
            {/* Review Block */}
            {needsReview && (
                <div className="bg-orange-50 border border-orange-200 p-5 rounded-2xl flex flex-col items-start gap-4 shadow-sm">
                    <div className="flex items-center gap-3 text-orange-800 font-bold">
                        <AlertCircle size={20} />
                        <span>待复习单词：{pendingMistakes.length}</span>
                    </div>
                    <p className="text-sm text-orange-700 leading-snug">你有一些错题需要复习。复习完成后才能解锁新内容。</p>
                    <button 
                        onClick={() => startLearning(true)}
                        className="w-full py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 active:bg-orange-800 transition shadow-sm active:scale-95 touch-manipulation"
                    >
                        立即复习
                    </button>
                </div>
            )}

            {/* Main Learning Block */}
            <div className={`bg-white border p-6 rounded-2xl flex flex-col items-center gap-6 shadow-xl ${needsReview ? 'opacity-50 grayscale pointer-events-none' : 'border-indigo-100'}`}>
                <div className="text-center">
                    <div className="text-indigo-600 font-bold text-lg mb-1">今日新词</div>
                    <div className="text-gray-400 text-sm">每日任务</div>
                </div>
                <button 
                    onClick={() => startLearning(false)}
                    className="w-full py-4 bg-indigo-600 text-white font-bold text-lg rounded-xl hover:bg-indigo-700 active:bg-indigo-800 transition shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 active:scale-95 touch-manipulation"
                >
                    <Zap fill="currentColor" /> 开始学习
                </button>
            </div>

            {/* Scenario Practice Block */}
            <button 
                onClick={() => setMode(AppMode.SCENARIO)}
                className="bg-white border border-gray-200 p-4 rounded-xl flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition active:scale-95 touch-manipulation"
            >
                <div className="text-left">
                    <div className="font-bold text-gray-800">场景实战</div>
                    <div className="text-xs text-gray-500">模拟海外真实任务</div>
                </div>
                <div className="bg-gray-100 p-2 rounded-full">→</div>
            </button>

            {/* Stats */}
            <div className="flex justify-between text-xs text-gray-400 px-4 mt-4 w-full">
                <span>已掌握: {progress.masteredIds.length}</span>
                <span>等级: B2</span>
            </div>
        </div>
      </div>
    );
  }

  if (mode === AppMode.SCENARIO) {
    return (
        <div className="min-h-screen bg-gray-100 p-4 flex flex-col safe-area-pb">
            <ScenarioPractice onBack={() => setMode(AppMode.DASHBOARD)} />
        </div>
    );
  }

  // Learn / Review Mode
  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center justify-center safe-area-pb">
      <div className="w-full max-w-md mb-4 flex justify-between items-center text-sm font-medium text-gray-500 shrink-0">
        <button onClick={() => setMode(AppMode.DASHBOARD)} className="p-2 -ml-2">退出</button>
        <span>{mode === AppMode.REVIEW ? '错题复习' : '单词学习'}</span>
        <span>剩余 {currentQueue.length} 个</span>
      </div>

      {loadingWord || !currentWord ? (
        <div className="flex flex-col items-center gap-4 animate-pulse">
            <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="text-indigo-600 font-medium">生成剧本中...</p>
        </div>
      ) : (
        <>
            {sessionStep === 'card' && (
                <WordCard 
                    wordData={currentWord} 
                    onMastered={handleMastered}
                    onNext={handleNext}
                    isReviewMode={mode === AppMode.REVIEW}
                />
            )}
            
            {sessionStep === 'quiz' && (
                <>
                 {quizType === 'listening' ? (
                     <ListeningGame word={currentWord} onResult={handleQuizResult} />
                 ) : (
                     <SpellingGame word={currentWord} onResult={handleQuizResult} />
                 )}
                </>
            )}
        </>
      )}
    </div>
  );
}