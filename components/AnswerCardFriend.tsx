import React from 'react';
import { Question } from '../types';

interface AnswerCardFriendProps {
  question: Question;
  answerText: string;
  isDarkMode: boolean;
  onClick: (q: Question) => void;
}

const AnswerCardFriend: React.FC<AnswerCardFriendProps> = ({ question, answerText, isDarkMode, onClick }) => {
  const bg = isDarkMode ? 'bg-[#2D2B35]/90 border-white/5' : 'bg-white border-slate-100';
  const titleColor = isDarkMode ? 'text-white' : 'text-slate-900';
  const bodyColor = isDarkMode ? 'text-white/70' : 'text-slate-500';
  const metaColor = isDarkMode ? 'text-white/35' : 'text-slate-300';

  return (
    <div
      onClick={() => onClick(question)}
      className={`w-full max-w-[720px] mx-auto mb-4 px-6 py-5 rounded-[18px] border shadow-sm transition-all active:scale-[0.99] cursor-pointer ${bg}`}
    >
      {/* 顶部：头像 + 用户名 */}
      <div className="flex items-center space-x-3 mb-4">
        <div className={`w-12 h-12 rounded-full overflow-hidden border ${isDarkMode ? 'border-white/10' : 'border-slate-200'}`}>
          <img
            src={question.asker.avatar}
            alt={question.asker.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />
          <div className={`w-full h-full flex items-center justify-center text-[11px] ${isDarkMode ? 'text-white/60' : 'text-slate-400'}`}>
            用户头像
          </div>
        </div>
        <div className={`text-[18px] font-bold ${titleColor}`}>{question.asker.name || '用户名称'}</div>
      </div>

      {/* 标题：# + 问题 */}
      <div className="flex items-start space-x-3 mb-4">
        <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-[#00D27B] flex items-center justify-center shadow-sm">
          <span className="text-white text-[14px] font-black">#</span>
        </div>
        <h2 className={`text-[16px] font-bold leading-snug tracking-tight ${titleColor} line-clamp-2`}>
          {question.text}
        </h2>
      </div>

      {/* 虚线分隔 */}
      <div className={`w-full border-t border-dashed ${isDarkMode ? 'border-white/10' : 'border-slate-200'} my-4`} />

      {/* 正文：回答 */}
      <p className={`text-[14px] leading-relaxed ${bodyColor} line-clamp-4`}>
        {answerText}
      </p>

      {/* 底部：日期 + 三点菜单 */}
      <div className="flex items-center justify-between mt-5">
        <span className={`text-[14px] font-medium ${metaColor}`}>01-27</span>
        <button
          type="button"
          className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-white/5' : 'hover:bg-slate-50'} ${metaColor}`}
          onClick={(e) => e.stopPropagation()}
          aria-label="更多"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AnswerCardFriend;

