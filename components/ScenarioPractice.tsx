import React, { useState, useEffect } from 'react';
import { generateScenarioFeedback, generateRandomScenario } from '../services/geminiService';
import { Send, RefreshCw, Star, ArrowLeft } from 'lucide-react';

export const ScenarioPractice: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [task, setTask] = useState<string>('任务接收中...');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{rating: number, polishedVersion: string, explanation: string} | null>(null);

  useEffect(() => {
    loadNewScenario();
  }, []);

  const loadNewScenario = async () => {
    setLoading(true);
    setFeedback(null);
    setInput('');
    const newTask = await generateRandomScenario();
    setTask(newTask);
    setLoading(false);
  };

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const result = await generateScenarioFeedback(task, input);
    setFeedback(result);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4 shrink-0">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 active:bg-gray-100 text-gray-600">
            <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-gray-800">场景实战</h2>
      </div>

      {/* Task Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-6 rounded-2xl shadow-lg mb-6 relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 p-4 opacity-20">
            <Star size={64} />
        </div>
        <div className="relative z-10">
            <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded uppercase tracking-wider">当前任务</span>
            <h3 className="text-xl font-medium mt-2 leading-relaxed">{loading && !feedback ? "任务加载中..." : task}</h3>
        </div>
      </div>

      {/* Input Area */}
      {!feedback ? (
        <div className="bg-white rounded-2xl shadow-md p-4 flex-grow flex flex-col">
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="用英语该怎么说？请输入..."
                className="w-full flex-grow resize-none outline-none text-gray-700 text-lg p-2"
                disabled={loading}
            />
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100 shrink-0">
                <button onClick={loadNewScenario} className="text-gray-400 hover:text-gray-600 transition p-2 active:bg-gray-100 rounded-full">
                    <RefreshCw size={20} />
                </button>
                <button 
                    onClick={handleSubmit}
                    disabled={loading || !input.trim()}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold shadow-md transition active:scale-95 ${loading || !input.trim() ? 'bg-gray-200 text-gray-400' : 'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800'}`}
                >
                    {loading ? '分析中...' : '提交'} <Send size={18} />
                </button>
            </div>
        </div>
      ) : (
        /* Feedback Area */
        <div className="bg-white rounded-2xl shadow-md p-6 flex-grow flex flex-col animate-fadeIn overflow-y-auto">
             <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-gray-800">AI 点评</h4>
                <div className="flex gap-1">
                    {[1,2,3,4,5].map(s => (
                        <Star key={s} size={16} className={s <= feedback.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                    ))}
                </div>
             </div>

             <div className="mb-6">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">你的表达</p>
                <p className="text-gray-600 line-through decoration-red-400/50">{input}</p>
             </div>

             <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg mb-6">
                <p className="text-xs font-bold text-green-600 uppercase mb-2">美剧级表达</p>
                <p className="text-lg font-serif italic text-gray-800">"{feedback.polishedVersion}"</p>
             </div>

             <p className="text-sm text-gray-500 leading-relaxed text-justify border-t border-gray-100 pt-4 mb-4">
                <span className="font-bold text-indigo-600">优化建议：</span>
                {feedback.explanation}
             </p>

             <button 
                onClick={loadNewScenario}
                className="mt-auto w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 active:bg-black transition active:scale-95 shadow-md"
            >
                下一个任务
            </button>
        </div>
      )}
    </div>
  );
};