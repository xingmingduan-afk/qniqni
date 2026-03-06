
import React, { useState } from 'react';
import { Question, Answer } from '../types';

interface QuestionDetailProps {
  question: Question;
  isDarkMode: boolean;
  onBack: () => void;
}

const QuestionDetail: React.FC<QuestionDetailProps> = ({ question, isDarkMode, onBack }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'friends'>('all');

  // Generate related answers based on question sampleAnswer
  const MOCK_ANSWERS: Answer[] = [
    {
      id: 'a1',
      questionId: question.id,
      content: question.sampleAnswer || '我觉得是那次在落日下的奔跑，风都是暖的。',
      author: { 
        name: '不响丸啦', 
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Felix&backgroundColor=b6e3f4',
      },
      timestamp: '1小时前',
      likes: 9999,
      meTooCount: 9999
    },
    {
      id: 'a2',
      questionId: question.id,
      content: '这个主题真的触动到我了，就像每个深夜里自愈的瞬间。',
      author: { 
        name: '深海潜水员', 
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=DeepSea&backgroundColor=b6e3f4',
      },
      timestamp: '6小时前',
      likes: 128,
      meTooCount: 45
    }
  ];

  return (
    <div className={`fixed inset-0 z-[150] flex flex-col animate-in slide-in-from-right duration-300 ${isDarkMode ? 'bg-[#1D1B26]' : 'bg-[#F8F9FA]'}`}>
      {/* 顶部导航 */}
      <header className={`flex items-center justify-between px-4 py-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
        <button onClick={onBack} className="p-2 active:scale-90 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h1 className="text-lg font-bold">Q你来答</h1>
        <button className="p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-32">
        {/* 问题大卡片 (薄荷绿) */}
        <div className="relative mt-2 mb-6 p-8 rounded-[40px] bg-[#D7F5E9] min-h-[220px] shadow-sm overflow-hidden">
          {/* 左上引号 */}
          <div className="absolute top-6 left-6 opacity-30">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="#3AB282"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14H15.017C13.9124 14 13.017 13.1046 13.017 12V5C13.017 3.89543 13.9124 3 15.017 3H21.017C22.1216 3 23.017 3.89543 23.017 5V12C23.017 13.1046 22.1216 14 21.017 14H20.017V16C20.017 18.2091 18.2261 20 16.017 20L14.017 21ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017V14H2.017C0.912431 14 0.017 13.1046 0.017 12V5C0.017 3.89543 0.912431 3 2.017 3H8.017C9.12157 3 10.017 3.89543 10.017 5V12C10.017 13.1046 9.12157 14 8.017 14H7.017V16C7.017 18.2091 5.22614 20 3.017 20L1.017 21Z"/></svg>
          </div>
          
          <div className="relative z-10 pt-4 pb-2">
            <p className="text-[#0D3B2E] text-[20px] font-bold leading-relaxed pr-12">
              {question.text}
            </p>
          </div>

          {/* 右下引号 */}
          <div className="absolute bottom-10 right-10 opacity-30 rotate-180">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="#3AB282"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14H15.017C13.9124 14 13.017 13.1046 13.017 12V5C13.017 3.89543 13.9124 3 15.017 3H21.017C22.1216 3 23.017 3.89543 23.017 5V12C23.017 13.1046 22.1216 14 21.017 14H20.017V16C20.017 18.2091 18.2261 20 16.017 20L14.017 21ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017V14H2.017C0.912431 14 0.017 13.1046 0.017 12V5C0.017 3.89543 0.912431 3 2.017 3H8.017C9.12157 3 10.017 3.89543 10.017 5V12C10.017 13.1046 9.12157 14 8.017 14H7.017V16C7.017 18.2091 5.22614 20 3.017 20L1.017 21Z"/></svg>
          </div>

          {/* 吉祥物小怪兽 */}
          <div className="absolute top-2 right-2 w-24 h-24">
             <svg viewBox="0 0 100 100" className="animate-float">
                <path d="M20 50 Q20 20 50 20 T80 50 Q80 80 50 80 T20 50" fill="#00D27B" />
                <path d="M15 40 Q5 35 15 30" fill="none" stroke="#00D27B" strokeWidth="8" strokeLinecap="round" />
                <path d="M85 40 Q95 35 85 30" fill="none" stroke="#00D27B" strokeWidth="8" strokeLinecap="round" />
                <rect x="35" y="42" width="12" height="6" fill="#000" rx="1" />
                <rect x="53" y="42" width="12" height="6" fill="#000" rx="1" />
                <path d="M35 45 L65 45" stroke="#000" strokeWidth="2" />
                <path d="M42 65 Q50 72 58 65" fill="none" stroke="#FFF" strokeWidth="3" strokeLinecap="round" />
             </svg>
          </div>

          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span className="text-[#3AB282] text-[12px] font-medium tracking-wider">—— 已有{question.watcherCount * 10}人参与了回答 ——</span>
          </div>
        </div>

        {/* 选项卡列表 */}
        <div className="flex space-x-6 mb-6 px-2">
          <button 
            onClick={() => setActiveTab('all')}
            className={`relative pb-2 text-[17px] font-bold transition-all ${activeTab === 'all' ? (isDarkMode ? 'text-white' : 'text-slate-900') : 'text-slate-400'}`}
          >
            全部回答
            {activeTab === 'all' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-slate-900 rounded-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('friends')}
            className={`relative pb-2 text-[17px] font-bold transition-all ${activeTab === 'friends' ? (isDarkMode ? 'text-white' : 'text-slate-900') : 'text-slate-400'}`}
          >
            仅看好友
            {activeTab === 'friends' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-slate-900 rounded-full" />}
          </button>
        </div>

        {/* 回答内容列表 */}
        <div className="space-y-4">
          {MOCK_ANSWERS.map((ans) => (
            <div key={ans.id} className={`p-6 rounded-[32px] ${isDarkMode ? 'bg-white/5' : 'bg-white shadow-sm'}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img src={ans.author.avatar} alt="" className="w-10 h-10 rounded-full bg-slate-100" />
                  <div>
                    <div className="flex items-center space-x-1">
                      <span className={`text-[15px] font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{ans.author.name}</span>
                    </div>
                    <p className="text-slate-400 text-[11px] mt-0.5">{ans.timestamp}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="bg-slate-900 text-white text-[11px] px-4 py-1.5 rounded-full font-bold">关注</button>
                  <button className="text-slate-300 p-1">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
                  </button>
                </div>
              </div>

              <p className={`text-[16px] leading-relaxed mb-6 ${isDarkMode ? 'text-white/90' : 'text-slate-700'}`}>
                {ans.content}
              </p>

              <div className="flex items-center space-x-3">
                <button className={`flex items-center space-x-1.5 px-4 py-2 rounded-full border ${isDarkMode ? 'bg-rose-500/10 border-rose-500/20' : 'bg-rose-50 border-rose-100'} text-rose-500 transition-transform active:scale-95`}>
                  <span className="text-sm">😍</span>
                  <span className="text-[12px] font-bold">+{ans.likes || 999}</span>
                </button>
                <button className={`flex items-center space-x-1.5 px-4 py-2 rounded-full border ${isDarkMode ? 'bg-blue-500/10 border-blue-500/20' : 'bg-blue-50 border-blue-100'} text-blue-500 transition-transform active:scale-95`}>
                  <span className="text-[12px] font-bold">俺也一样</span>
                  <span className="text-[12px] font-bold">+{ans.meTooCount || 99}</span>
                </button>
                <button className="p-2 text-slate-300 ml-auto">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 吸底操作栏 */}
      <div className="fixed bottom-8 left-0 right-0 px-6 flex items-center space-x-4">
        <button className="flex-1 bg-[#1F2129] text-white py-4.5 rounded-full font-bold text-[16px] shadow-lg active:scale-95 transition-transform">
          Q你来答
        </button>
        <button className="flex-1 bg-[#FF5F3F] text-white py-4.5 rounded-full font-bold text-[16px] shadow-lg active:scale-95 transition-transform">
          这题我会
        </button>
      </div>
    </div>
  );
};

export default QuestionDetail;
