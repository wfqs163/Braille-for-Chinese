import React, { useState, useEffect } from 'react';
import { fetchPinyinData } from './services/geminiService';
import { getBraille } from './utils/brailleLogic';
import { BrailleChar } from './types';
import BrailleCell from './components/BrailleCell';
import ReferenceTable from './components/ReferenceTable';
import { AlertCircle, RefreshCw, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [results, setResults] = useState<BrailleChar[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleConvert = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    setError(null);
    setResults([]);
    setHasSearched(true);

    try {
      const pinyinData = await fetchPinyinData(input);
      
      const converted: BrailleChar[] = pinyinData.map(item => {
        const { current, double } = getBraille(item.initial, item.final, item.tone);
        return {
          hanzi: item.char,
          pinyin: `${item.initial}${item.final}`, // Simple representation
          initial: item.initial,
          final: item.final,
          tone: item.tone,
          currentScheme: current,
          doubleScheme: double
        };
      });

      setResults(converted);
    } catch (err) {
      setError('转换失败，请检查网络或稍后再试。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleConvert();
    }
  };

  return (
    <div className="min-h-screen w-full bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] bg-fixed py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      
      {/* Header */}
      <header className="text-center mb-12 relative">
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-yellow-300 rounded-full opacity-50 blur-2xl animate-pulse"></div>
        <div className="absolute top-0 -right-10 w-32 h-32 bg-pink-300 rounded-full opacity-50 blur-3xl"></div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold text-indigo-600 tracking-tight font-cute relative z-10 drop-shadow-sm">
          趣读盲文
          <Sparkles className="inline-block ml-3 text-yellow-400 w-10 h-10 align-top animate-bounce" />
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
          输入汉字，探索神奇的指尖语言！
        </p>
      </header>

      {/* Input Section */}
      <div className="w-full max-w-3xl relative z-10">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="在此输入汉字 (例如: 你好世界)"
            className="w-full px-8 py-6 text-xl md:text-2xl rounded-full border-4 border-indigo-100 focus:border-sky-400 focus:ring-4 focus:ring-sky-100 outline-none shadow-xl bg-indigo-400 text-white placeholder-indigo-200 transition-all font-cute"
          />
          <button
            onClick={handleConvert}
            disabled={loading || !input.trim()}
            className="absolute right-3 bg-gradient-to-r from-sky-400 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 text-white p-4 rounded-full shadow-lg transform transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <RefreshCw className="w-8 h-8 animate-spin" /> : <span className="text-xl font-bold px-4">转换</span>}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-6 flex items-center text-red-500 bg-red-50 px-6 py-3 rounded-xl shadow-sm border border-red-100">
          <AlertCircle className="w-5 h-5 mr-2" />
          {error}
        </div>
      )}

      {/* Results Section */}
      {results.length > 0 && (
        <div className="w-full max-w-6xl mt-16 animate-fade-in-up">
          <div className="grid grid-cols-1 gap-8">
            {/* Iterate over each character */}
            {results.map((charData, idx) => (
              <div key={idx} className="bg-white rounded-3xl shadow-lg border-4 border-indigo-50 overflow-hidden flex flex-col md:flex-row">
                
                {/* Character Info (Left) */}
                <div className="bg-indigo-50/50 p-6 md:w-48 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-indigo-100">
                  <div className="text-6xl font-black text-indigo-600 font-cute mb-2">{charData.hanzi}</div>
                  <div className="text-xl text-gray-500 font-mono bg-white px-3 py-1 rounded-lg shadow-sm">
                    {charData.initial}{charData.final} <span className="text-xs align-top text-indigo-400">{charData.tone}</span>
                  </div>
                </div>

                {/* Schemes (Right) */}
                <div className="flex-1 p-6 grid md:grid-cols-2 gap-8">
                  
                  {/* Current Scheme */}
                  <div className="flex flex-col items-center md:items-start">
                    <div className="flex items-center mb-4">
                      <span className="bg-sky-100 text-sky-700 px-3 py-1 rounded-lg font-bold text-sm mr-2">方案一</span>
                      <h3 className="text-lg font-bold text-gray-700">现行盲文</h3>
                    </div>
                    <div className="flex space-x-2">
                      {charData.currentScheme.length > 0 ? (
                        charData.currentScheme.map((cell, i) => (
                          <div key={i} className="flex flex-col items-center">
                            <BrailleCell dots={cell.value} activeColor="bg-sky-500" />
                            <span className="text-xs text-gray-400 mt-1">
                              {i === 0 && charData.initial ? '声' : i === charData.currentScheme.length - 1 && charData.tone !== 0 ? '调' : '韵'}
                            </span>
                          </div>
                        ))
                      ) : (
                        <span className="text-gray-300 italic">无盲文数据</span>
                      )}
                    </div>
                  </div>

                  {/* Double Scheme */}
                  <div className="flex flex-col items-center md:items-start relative">
                     {/* Decorative separator for mobile */}
                     <div className="md:hidden w-full h-px bg-gray-100 my-4"></div>
                     
                    <div className="flex items-center mb-4">
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg font-bold text-sm mr-2">方案二</span>
                      <h3 className="text-lg font-bold text-gray-700">双拼盲文</h3>
                    </div>
                    <div className="flex space-x-2">
                       {charData.doubleScheme.map((cell, i) => (
                          <div key={i} className="flex flex-col items-center">
                            <BrailleCell dots={cell.value} activeColor="bg-purple-500" />
                             <span className="text-xs text-gray-400 mt-1">
                              {i === 0 ? '声' : '韵+调'}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State / Prompt */}
      {!hasSearched && !loading && (
        <div className="mt-20 text-center opacity-60">
           <div className="inline-block p-6 bg-white rounded-full shadow-inner mb-4">
              <span className="text-6xl">🐼</span>
           </div>
           <p className="text-xl text-gray-500 font-cute">试着输入 "熊猫" 看看？</p>
        </div>
      )}

      {/* Reference Tables */}
      <ReferenceTable />

      {/* Footer */}
      <footer className="mt-20 text-gray-400 text-sm font-medium">
        <p>Made with ❤️ & Gemini • 仅供学习娱乐使用</p>
      </footer>

    </div>
  );
};

export default App;