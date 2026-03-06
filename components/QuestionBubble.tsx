
import React, { useState, useRef } from 'react';
import { Question } from '../types';

interface QuestionBubbleProps {
  question: Question;
  onClick: (q: Question) => void;
  onLongPress: (q: Question) => void;
  isDarkMode: boolean;
}

const QuestionBubble: React.FC<QuestionBubbleProps> = ({ question, onClick, onLongPress, isDarkMode }) => {
  const [isPressing, setIsPressing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleStart = () => {
    setIsPressing(true);
    timerRef.current = window.setTimeout(() => {
      onLongPress(question);
      setIsPressing(false);
    }, 600);
  };

  const handleEnd = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (isPressing) {
      onClick(question);
    }
    setIsPressing(false);
  };

  const bubbleStyle: React.CSSProperties = {
    left: `${question.position.x}%`,
    top: `${question.position.y}%`,
    transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
    opacity: (question.isSinking || question.isPopping) ? 0 : 1,
    transform: question.isPopping 
      ? 'scale(2) blur(30px)' 
      : question.isSinking 
        ? 'translateY(100vh) scale(0.2)' 
        : (isPressing ? 'scale(0.92)' : (isHovered ? 'scale(1.05)' : 'scale(1)')),
    backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.8)',
  };

  return (
    <div
      style={bubbleStyle}
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
      className={`absolute cursor-pointer flex items-center justify-center p-4 md:p-6 w-36 h-36 md:w-56 md:h-56 rounded-full glass border border-white/40 shadow-xl backdrop-blur-xl animate-float group z-10 ${question.isSinking || question.isPopping ? 'pointer-events-none' : ''}`}
    >
      {/* Glow Effect with Macaron Colors */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br opacity-30 group-hover:opacity-60 transition-opacity blur-2xl`} 
           style={{ background: `radial-gradient(circle, ${question.color}66 0%, transparent 70%)` }} />
      
      <div className="animate-breathe flex flex-col items-center text-center relative z-20">
        {/* Friend Recommendation Badge */}
        {question.recommendedBy && !question.isOfficial && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[9px] px-2 py-0.5 rounded-full whitespace-nowrap border border-white/30 shadow-md flex items-center space-x-1">
            <span>{question.recommendedBy} 推荐</span>
          </div>
        )}

        {/* Friend Question Badge */}
        {question.isFriendQuestion && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[9px] px-2 py-0.5 rounded-full whitespace-nowrap border border-white/30 shadow-md flex items-center space-x-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            <span>好友提问</span>
          </div>
        )}

        {/* Asker Avatar */}
        <div className="relative mb-2 md:mb-3">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white/60 overflow-hidden shadow-sm">
            <img src={question.asker.avatar} alt={question.asker.name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border border-white/80 animate-pulse" 
               style={{ backgroundColor: question.color }} />
          
          {/* Latest Question Star Badge */}
          {question.isLatest && (
            <div className="absolute -top-1 -right-2 bg-rose-500 text-white p-0.5 rounded-full border border-white/30 shadow-md animate-pulse">
              <svg className="w-3 h-3 text-yellow-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
            </div>
          )}
        </div>

        <p className={`text-xs md:text-base font-medium leading-tight px-3 line-clamp-3 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
          {question.text}
        </p>

        <div className={`mt-2 md:mt-3 flex items-center rounded-full px-2 py-0.5 border ${isDarkMode ? 'bg-black/20 border-white/10' : 'bg-white/40 border-slate-200'}`}>
          <span className={`text-[8px] md:text-[9px] font-bold ${isDarkMode ? 'text-white/60' : 'text-slate-500'}`}>
            {question.watcherCount} 人已参与
          </span>
        </div>
      </div>
    </div>
  );
};

export default QuestionBubble;
