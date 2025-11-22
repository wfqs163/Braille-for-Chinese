import React from 'react';
import { currentInitials, currentFinals, currentTones, doubleInitials, doubleFinals } from '../utils/brailleData';
import BrailleCell from './BrailleCell';

const ReferenceTable: React.FC = () => {

  const renderSection = (
    data: Record<string, number[]>, 
    title: string, 
    subtitle: string | undefined, 
    cardBg: string, 
    dotColor: string
  ) => (
    <div className="mb-8 last:mb-0">
      <h4 className="text-lg font-bold text-gray-700 mb-3 font-cute flex items-center">
        <span className={`w-2 h-6 rounded-full mr-2 ${dotColor}`}></span>
        {title}
      </h4>
      {subtitle && <p className="text-xs text-gray-500 mb-3 italic bg-white/60 p-2 rounded-lg">{subtitle}</p>}
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2.5">
        {Object.entries(data).filter(([key]) => key !== '').map(([key, dots]) => (
          <div key={key} className={`flex flex-col items-center justify-center ${cardBg} p-2 rounded-xl hover:scale-105 transition-transform duration-200 cursor-default`}>
            <span className="text-sm font-bold text-gray-700 mb-1.5 font-mono">{key}</span>
            <BrailleCell dots={dots} size="sm" activeColor={dotColor} />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-[90rem] mx-auto mt-16 px-4 pb-20">
      <div className="text-center mb-10">
        <h3 className="text-3xl font-extrabold text-indigo-800 font-cute inline-block relative">
           拼音盲文对照表
           <span className="absolute -top-6 -right-8 text-4xl animate-bounce delay-700">🧐</span>
        </h3>
        <p className="text-indigo-400 mt-2 font-medium">左右对照，轻松掌握两种方案！</p>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        {/* Left Column: Current Scheme */}
        <div className="bg-white/80 backdrop-blur-md rounded-[2rem] p-6 md:p-8 shadow-xl border-4 border-white ring-4 ring-sky-100">
            <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-sky-100 border-dashed">
                <div className="flex items-center">
                  <div className="bg-sky-400 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold shadow-md mr-4">1</div>
                  <div>
                    <h2 className="text-2xl font-bold text-sky-800 font-cute">现行盲文方案</h2>
                    <span className="text-sky-500 text-sm font-bold bg-sky-50 px-2 py-0.5 rounded-md">通用标准</span>
                  </div>
                </div>
            </div>
            
            {renderSection(currentInitials, "声母 (Initials)", undefined, "bg-sky-100/50", "bg-sky-500")}
            {renderSection(currentFinals, "韵母 (Finals)", undefined, "bg-sky-100/50", "bg-sky-500")}
            {renderSection(currentTones, "声调 (Tones)", "通常省略，仅在必要时标出", "bg-sky-100/50", "bg-sky-500")}
        </div>

        {/* Right Column: Double Scheme */}
        <div className="bg-white/80 backdrop-blur-md rounded-[2rem] p-6 md:p-8 shadow-xl border-4 border-white ring-4 ring-purple-100">
            <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-purple-100 border-dashed">
                <div className="flex items-center">
                  <div className="bg-purple-400 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold shadow-md mr-4">2</div>
                  <div>
                    <h2 className="text-2xl font-bold text-purple-800 font-cute">双拼盲文方案</h2>
                    <span className="text-purple-500 text-sm font-bold bg-purple-50 px-2 py-0.5 rounded-md">高效紧凑</span>
                  </div>
                </div>
            </div>

            {renderSection(doubleInitials, "声母 (Initials)", undefined, "bg-purple-100/50", "bg-purple-500")}
            {renderSection(doubleFinals, "韵母 (Finals)", "注：双拼韵母不仅表示韵母，还包含声调信息（此处展示基础形）", "bg-purple-100/50", "bg-purple-500")}
            
            <div className="mt-8 bg-purple-50 p-4 rounded-xl text-purple-800 text-sm border border-purple-100">
              <p className="font-bold mb-1">💡 双拼小贴士：</p>
              <p>双拼方案严格遵循 "两方一字" 的规则。第一方是声母，第二方是带调韵母。如果不带声母（零声母），第一方通常有特定标记。</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ReferenceTable;