
import React, { useState } from 'react';
import { Question, Answer } from '../types';

interface AnswerModalProps {
  question: Question;
  onClose: () => void;
  onSubmit: (text: string) => void;
  isDarkMode: boolean;
}

const MOCK_ANSWERS: Answer[] = [
  {
    id: 'a1',
    questionId: '',
    content: '我觉得是那次在落日下的奔跑，风都是暖的。',
    author: { name: '小鹿', avatar: 'https://i.pravatar.cc/150?u=a1' },
    timestamp: '1小时前',
    likes: 12,
    meTooCount: 5
  },
  {
    id: 'a2',
    questionId: '',
    content: '可能是深夜里的一碗热汤面吧，很平凡但很治愈。',
    author: { name: '面条人', avatar: 'https://i.pravatar.cc/150?u=a2' },
    timestamp: '2小时前',
    likes: 8,
    meTooCount: 3
  }
];

const AnswerModal: React.FC<AnswerModalProps> = ({ question, onClose, onSubmit, isDarkMode }) => {
  const [text, setText] = useState('');
  const [activeTab, setActiveTab] = useState<'answer' | 'community'>('answer');

  const theme = isDarkMode 
    ? {
        overlay: 'bg-black/60',
        panel: 'bg-[#1D1B26]/90 border-white/10 text-white',
        secondaryText: 'text-white/50',
        tabActive: 'text-white border-blue-400',
        tabInactive: 'text-white/40',
        input: 'bg-white/5 border-white/10 text-white placeholder-white/20',
        card: 'bg-white/5 border-white/5',
        cardText: 'text-white/90',
        cardAuthor: 'text-white/80',
        btnInactive: 'bg-white/10 text-white/20'
      }
    : {
        overlay: 'bg-slate-900/40',
        panel: 'bg-[#FDFCF0]/95 border-slate-200 text-slate-800',
        secondaryText: 'text-slate-500',
        tabActive: 'text-indigo-600 border-indigo-500',
        tabInactive: 'text-slate-400',
        input: 'bg-white border-slate-200 text-slate-800 placeholder-slate-300',
        card: 'bg-white border-slate-100 shadow-sm',
        cardText: 'text-slate-700',
        cardAuthor: 'text-slate-600',
        btnInactive: 'bg-slate-100 text-slate-300'
      };

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in zoom-in duration-300 ${theme.overlay}`}>
      <div className={`w-full max-w-xl rounded-[40px] border flex flex-col shadow-2xl relative overflow-hidden h-[85vh] transition-colors duration-500 ${theme.panel}`}>
        {/* Decorative Glows */}
        <div className={`absolute top-0 right-0 w-64 h-64 ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-200/20'} blur-[100px] -z-10`} />
        <div className={`absolute bottom-0 left-0 w-64 h-64 ${isDarkMode ? 'bg-purple-500/10' : 'bg-pink-200/20'} blur-[100px] -z-10`} />

        <div className="p-8 pb-4 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-3">
              <img src={question.asker.avatar} alt="" className={`w-10 h-10 rounded-full border ${isDarkMode ? 'border-white/20' : 'border-slate-200'}`} />
              <div>
                <p className={`${theme.secondaryText} text-xs font-medium`}>{question.asker.name} 提问</p>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold">主题探讨</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className={`${theme.secondaryText} hover:scale-110 transition-transform p-2`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <h2 className="text-2xl font-bold mb-8 leading-snug">
            {question.text}
          </h2>

          <div className={`flex space-x-6 border-b mb-6 ${isDarkMode ? 'border-white/10' : 'border-slate-100'}`}>
            <button 
              onClick={() => setActiveTab('answer')}
              className={`pb-4 px-2 text-sm font-bold transition-all ${activeTab === 'answer' ? theme.tabActive + ' border-b-2' : theme.tabInactive}`}
            >
              我要回答
            </button>
            <button 
              onClick={() => setActiveTab('community')}
              className={`pb-4 px-2 text-sm font-bold transition-all ${activeTab === 'community' ? theme.tabActive + ' border-b-2' : theme.tabInactive}`}
            >
              已有回答 ({question.watcherCount})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-8 custom-scrollbar">
          {activeTab === 'answer' ? (
            <div className="flex flex-col h-full">
              <textarea
                autoFocus
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="在这里写下你的共鸣..."
                className={`w-full h-48 rounded-3xl p-6 transition-all focus:outline-none focus:ring-4 ${isDarkMode ? 'focus:ring-blue-500/20' : 'focus:ring-indigo-500/10'} resize-none border ${theme.input}`}
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <button className={`flex items-center space-x-2 px-4 py-2 rounded-2xl transition-all border ${isDarkMode ? 'bg-white/5 border-white/5 text-white/60 hover:bg-white/10' : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span className="text-xs font-medium">记录瞬间</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 pb-8">
              {MOCK_ANSWERS.map(ans => (
                <div key={ans.id} className={`p-5 rounded-3xl border transition-colors ${theme.card}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <img src={ans.author.avatar} alt="" className="w-6 h-6 rounded-full" />
                      <span className={`text-sm font-semibold ${theme.cardAuthor}`}>{ans.author.name}</span>
                    </div>
                    <span className={`text-[10px] ${theme.secondaryText}`}>{ans.timestamp}</span>
                  </div>
                  <p className={`text-[14px] leading-relaxed mb-4 ${theme.cardText}`}>{ans.content}</p>
                  <div className="flex items-center space-x-4">
                    <button className={`flex items-center space-x-1 transition-colors ${isDarkMode ? 'text-white/40 hover:text-rose-400' : 'text-slate-400 hover:text-rose-500'}`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                      <span className="text-xs font-bold">{ans.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {activeTab === 'answer' && (
          <div className="p-8">
            <button
              onClick={() => text.trim() && onSubmit(text)}
              disabled={!text.trim()}
              className={`w-full py-5 rounded-[24px] font-bold text-lg transition-all ${
                text.trim() 
                  ? 'bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white shadow-xl shadow-blue-500/40 active:scale-95' 
                  : theme.btnInactive + ' cursor-not-allowed'
              }`}
            >
              共鸣发表
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnswerModal;
