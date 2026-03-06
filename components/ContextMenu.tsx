
import React from 'react';
import { Question } from '../types';

interface ContextMenuProps {
  question: Question;
  onDismiss: (q: Question) => void;
  onRecommend: (q: Question) => void;
  onClose: () => void;
}

const ContextMenu: React.FC<ContextMenuProps> = ({ question, onDismiss, onRecommend, onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-in zoom-in duration-200" onClick={onClose}>
      <div className="w-64 glass rounded-3xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b border-white/10 text-center">
          <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">调整这颗气泡</p>
          <p className="text-white text-sm line-clamp-1">{question.text}</p>
        </div>
        <button 
          onClick={() => onDismiss(question)}
          className="w-full p-4 text-left text-rose-400 hover:bg-white/5 transition-colors flex items-center space-x-3"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">我不适合回答</span>
        </button>
        <button 
          onClick={() => onRecommend(question)}
          className="w-full p-4 text-left text-blue-400 hover:bg-white/5 transition-colors flex items-center space-x-3"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span className="font-medium">推荐给懂的人</span>
        </button>
        <button 
          onClick={onClose}
          className="w-full p-4 text-center text-white/40 hover:bg-white/5 transition-colors text-sm"
        >
          取消
        </button>
      </div>
    </div>
  );
};

export default ContextMenu;
