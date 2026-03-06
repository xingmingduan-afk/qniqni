
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  isDarkMode: boolean;
  onClick: (q: Question) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, isDarkMode, onClick }) => {
  const cardBg = isDarkMode ? 'bg-[#2D2B35]/80' : 'bg-white/90';
  const textColor = isDarkMode ? 'text-white' : 'text-slate-800';
  const subTextColor = isDarkMode ? 'text-white/40' : 'text-slate-400';

  return (
    <div 
      onClick={() => onClick(question)}
      className={`w-full max-w-[340px] mx-auto mb-4 p-5 rounded-[32px] shadow-xl backdrop-blur-md border ${isDarkMode ? 'border-white/5' : 'border-white/20'} transition-all active:scale-[0.98] cursor-pointer`}
      style={{ backgroundColor: isDarkMode ? undefined : 'white' }}
    >
      {/* Header: User Info */}
      <div className="flex items-center space-x-2.5 mb-5">
        <div className="relative">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-green-400/30">
            <img src={question.asker.avatar} alt="" className="w-full h-full object-cover" />
          </div>
        </div>
        <span className={`font-bold text-sm ${textColor}`}>{question.asker.name}</span>
      </div>

      {/* Body: Question Text */}
      <div className="mb-8">
        <h2 className={`text-lg font-bold leading-snug ${textColor} tracking-tight line-clamp-3`}>
          {question.text}
        </h2>
      </div>

      {/* Footer: Stats & Date */}
      <div className="flex justify-between items-center text-[10px] font-bold tracking-tight uppercase">
        <span className={subTextColor}>已有 {question.watcherCount * 10} 人参与</span>
        <span className={subTextColor}>2025.10.12</span>
      </div>
    </div>
  );
};

export default QuestionCard;
