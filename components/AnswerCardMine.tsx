
import React from 'react';
import { Question } from '../types';

interface AnswerCardMineProps {
  question: Question;
  answerText: string;
  isDarkMode: boolean;
  onClick: (q: Question) => void;
}

const AnswerCardMine: React.FC<AnswerCardMineProps> = ({ question, answerText, isDarkMode, onClick }) => {
  const cardBg = isDarkMode ? 'bg-[#2D2B35]/90' : 'bg-white';
  const textColor = isDarkMode ? 'text-white' : 'text-slate-800';
  const subTextColor = isDarkMode ? 'text-white/40' : 'text-slate-400';

  return (
    <div 
      onClick={() => onClick(question)}
      className={`w-full max-w-[360px] mx-auto mb-4 p-6 rounded-[32px] shadow-sm border ${isDarkMode ? 'border-white/5' : 'border-slate-50'} transition-all active:scale-[0.98] cursor-pointer ${cardBg}`}
    >
      {/* 头部：# 标签和问题标题 */}
      <div className="flex items-start space-x-3 mb-5">
        <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-[#00D27B] flex items-center justify-center shadow-sm">
          <span className="text-white text-[14px] font-black">#</span>
        </div>
        <h2 className={`text-[16px] font-bold leading-snug ${textColor} line-clamp-2`}>
          {question.text}
        </h2>
      </div>

      {/* 虚线分隔符 */}
      <div className={`w-full border-t border-dashed mb-5 ${isDarkMode ? 'border-white/10' : 'border-slate-100'}`} />

      {/* 正文：回答内容 */}
      <div className="mb-6">
        <p className={`text-[14px] leading-relaxed ${isDarkMode ? 'text-white/80' : 'text-slate-500'} whitespace-pre-line`}>
          {answerText}
        </p>
      </div>

      {/* 底部：时间与三点菜单 */}
      <div className="flex justify-between items-center">
        <span className={`${subTextColor} text-[11px] font-medium`}>1分钟前</span>
        <button className={`${subTextColor} p-1 hover:text-slate-600 transition-colors`}>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AnswerCardMine;
