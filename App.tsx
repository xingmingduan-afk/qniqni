
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Question } from './types';
import { fetchCuratedQuestions } from './services/geminiService';
import QuestionBubble from './components/QuestionBubble';
import QuestionCard from './components/QuestionCard';
import QuestionDetail from './components/QuestionDetail';
import AnswerModal from './components/AnswerModal';
import AnswerCardMine from './components/AnswerCardMine';
import AnswerCardFriend from './components/AnswerCardFriend';
import ContextMenu from './components/ContextMenu';

// Macaron Palette
const MACARON_COLORS = ['#B8E1DD', '#F7C5CC', '#F9EB8F', '#D6C4E1', '#AED9E0', '#FFD8B1'];

type TabType = 'mine' | 'home' | 'friends';
type SubTabType = 'questions' | 'answers';

const App: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [answeringQuestion, setAnsweringQuestion] = useState<Question | null>(null);
  const [contextMenuQuestion, setContextMenuQuestion] = useState<Question | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('home' as TabType);
  const [friendsSubTab, setFriendsSubTab] = useState<SubTabType>('questions');
  const [mineSubTab, setMineSubTab] = useState<SubTabType>('questions');

  // Gesture tracking
  const dragStartX = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const swipeThreshold = 50;

  const getZonePosition = (index: number) => {
    const zones = [
      { x: [10, 25], y: [15, 28] },
      { x: [42, 58], y: [15, 28] },
      { x: [10, 25], y: [40, 53] },
      { x: [42, 58], y: [40, 53] },
      { x: [10, 25], y: [65, 78] },
      { x: [42, 58], y: [65, 78] },
    ];
    const zone = zones[index % zones.length];
    const x = zone.x[0] + Math.random() * (zone.x[1] - zone.x[0]);
    const y = zone.y[0] + Math.random() * (zone.y[1] - zone.y[0]);
    return { x, y };
  };

  const loadQuestions = useCallback(async (isInitial = false) => {
    if (isRefreshing) return;
    if (!isInitial) {
      setQuestions(prev => prev.map(q => ({ ...q, isSinking: true })));
      setIsRefreshing(true);
    }
    setIsLoading(true);
    try {
      const curatedItems = await fetchCuratedQuestions();
      // We need 4 normal questions (1 recommended, 1 friend, 1 latest, 1 normal) to make a total of 6
      const selectedCurated = curatedItems.slice(0, 4);
      
      const newQuestions: Question[] = selectedCurated.map((item, index) => {
        const isRecommended = index === 0;
        const isFriendQuestion = index === 1;
        const isLatest = index === 2;
        return {
          id: Math.random().toString(36).substr(2, 9),
          text: item.text,
          sampleAnswer: item.sampleAnswer,
          watcherCount: Math.floor(Math.random() * 50) + 10,
          color: MACARON_COLORS[index % MACARON_COLORS.length],
          asker: {
            name: item.askerName,
            avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${item.askerName}&backgroundColor=ffffff`
          },
          recommendedBy: isRecommended ? "娜娜米" : undefined,
          isFriendQuestion: isFriendQuestion,
          isLatest: isLatest,
          position: { x: 0, y: 0 } // Will be set later
        };
      });

      const officialQuestions: Question[] = [
        {
          id: 'official-1',
          text: '你最喜欢的一本书是什么？',
          watcherCount: 128,
          color: '#FFD8B1',
          asker: {
            name: '喵飞',
            avatar: 'https://i.postimg.cc/qz2k5dKG/wei-xin-tu-pian-20260305115645-613-7.png'
          },
          isOfficial: true,
          position: { x: 0, y: 0 }
        },
        {
          id: 'official-2',
          text: '如果可以回到过去，你想对十年前的自己说什么？',
          watcherCount: 256,
          color: '#AED9E0',
          asker: {
            name: '喵飞',
            avatar: 'https://i.postimg.cc/qz2k5dKG/wei-xin-tu-pian-20260305115645-613-7.png'
          },
          isOfficial: true,
          position: { x: 0, y: 0 }
        }
      ];

      // Combine and assign positions to ensure each gets a unique zone (0-5)
      const allQuestions = [...officialQuestions, ...newQuestions];
      const finalQuestions = allQuestions.map((q, index) => ({
        ...q,
        position: getZonePosition(index)
      }));

      if (!isInitial) await new Promise(resolve => setTimeout(resolve, 600));
      setQuestions(finalQuestions);
    } catch (error) {
      console.error("Load failed", error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [isRefreshing]);

  useEffect(() => {
    loadQuestions(true);
  }, [loadQuestions]);

  // Home Page Swiping (Horizontal)
  const onDragStart = (clientX: number) => {
    if (activeTab !== 'home') return;
    dragStartX.current = clientX;
  };

  const onDragEnd = (clientX: number) => {
    if (activeTab !== 'home' || dragStartX.current === null) return;
    const deltaX = clientX - dragStartX.current;
    if (Math.abs(deltaX) > swipeThreshold) {
      loadQuestions(false);
    }
    dragStartX.current = null;
  };

  // List Scrolling (Vertical Mouse Drag)
  const onListDragStart = (e: React.MouseEvent) => {
    if (activeTab === 'home' || !scrollContainerRef.current) return;
    dragStartY.current = e.clientY;
    const startScrollTop = scrollContainerRef.current.scrollTop;

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (dragStartY.current === null || !scrollContainerRef.current) return;
      const deltaY = moveEvent.clientY - dragStartY.current;
      scrollContainerRef.current.scrollTop = startScrollTop - deltaY;
    };

    const onMouseUp = () => {
      dragStartY.current = null;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const handleBubbleClick = (q: Question) => {
    setAnsweringQuestion(q);
  };
  
  const handleCardClick = (q: Question) => {
    setSelectedQuestion(q);
  };

  const handleLongPress = (q: Question) => setContextMenuQuestion(q);

  const handleAskQuestion = () => {
    const text = prompt("你想向大家提问什么？");
    if (text) {
      const pos = getZonePosition(questions.length);
      const newQ: Question = {
        id: Math.random().toString(36).substr(2, 9),
        text,
        watcherCount: 0,
        color: MACARON_COLORS[Math.floor(Math.random() * MACARON_COLORS.length)],
        asker: {
          name: "我",
          avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=myself&backgroundColor=ffffff"
        },
        position: pos
      };
      setQuestions(prev => [newQ, ...prev]);
    }
  };

  const handleAnswerSubmit = (text: string) => {
    console.log("Submitted answer:", text);
    if (answeringQuestion) {
      setQuestions(prev => prev.map(q => 
        q.id === answeringQuestion.id ? { ...q, isSinking: true } : q
      ));
      
      setTimeout(() => {
        setQuestions(prev => prev.filter(q => q.id !== answeringQuestion.id));
      }, 800);
    }
    setAnsweringQuestion(null);
  };

  const themeStyles = isDarkMode 
    ? {
        bg: 'bg-[#1D1B26]',
        glow1: 'bg-indigo-900/40', glow2: 'bg-purple-900/40',
        glassBtn: 'bg-white/10 hover:bg-white/20 border-white/10 shadow-lg',
        iconColor: 'text-white', titleColor: 'text-white',
        navBg: 'bg-[#1D1B26]/80', navActive: 'text-indigo-400',
        subTabBg: 'bg-white/5', subTabActive: 'bg-indigo-500 text-white'
      }
    : {
        bg: 'bg-[#FDFCF0]', 
        glow1: 'bg-blue-200/40', glow2: 'bg-pink-200/40',
        glassBtn: 'bg-white hover:bg-slate-50 border-slate-300 shadow-xl',
        iconColor: 'text-slate-700', titleColor: 'text-slate-800',
        navBg: 'bg-white/80', navActive: 'text-indigo-600',
        subTabBg: 'bg-slate-100', subTabActive: 'bg-white text-indigo-600 shadow-sm'
      };

  const renderSubTabs = (currentTab: SubTabType, setTab: (t: SubTabType) => void) => (
    <div className="flex justify-center mb-6 px-6">
      <div className={`inline-flex p-1 rounded-2xl ${themeStyles.subTabBg} backdrop-blur-lg border ${isDarkMode ? 'border-white/5' : 'border-slate-200/50'}`}>
        <button 
          onClick={() => setTab('questions')}
          className={`px-6 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 ${currentTab === 'questions' ? themeStyles.subTabActive : 'text-slate-400'}`}
        >
          提问
        </button>
        <button 
          onClick={() => setTab('answers')}
          className={`px-6 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 ${currentTab === 'answers' ? themeStyles.subTabActive : 'text-slate-400'}`}
        >
          回答
        </button>
      </div>
    </div>
  );

  return (
    <div className={`relative w-full h-screen overflow-hidden font-sans transition-colors duration-1000 ${themeStyles.bg}`}>
      {/* Background with interactive glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className={`absolute top-[-10%] left-[-10%] w-[70%] h-[70%] rounded-full blur-[140px] animate-pulse ${themeStyles.glow1}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full blur-[140px] animate-pulse delay-700 ${themeStyles.glow2}`} />
      </div>

      {/* Header Controls */}
      <header className="fixed top-0 left-0 right-0 p-4 md:p-8 flex justify-between items-center z-[100] backdrop-blur-sm md:backdrop-blur-none">
        <div className="flex-1 flex justify-start">
          <button onClick={() => window.history.back()} className={`${themeStyles.glassBtn} border w-10 h-10 rounded-2xl flex items-center justify-center transition-all active:scale-95`}>
            <svg className={`w-5 h-5 ${themeStyles.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
          </button>
        </div>
        <div className="flex-1 flex justify-center">
          <h1 className={`text-xl md:text-2xl font-black tracking-tighter ${themeStyles.titleColor} drop-shadow-sm`}>Q你来答</h1>
        </div>
        <div className="flex-1 flex justify-end items-center space-x-2 md:space-x-4">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className={`${themeStyles.glassBtn} border w-10 h-10 rounded-2xl flex items-center justify-center transition-all`}>
            {isDarkMode ? <svg className="w-5 h-5 text-amber-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg> : <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zM18.36 16.95a.996.996 0 00-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06a.996.996 0 000-1.41z"/></svg>}
          </button>
          {activeTab === 'home' && (
            <button 
              onClick={() => loadQuestions(false)} 
              disabled={isRefreshing} 
              className={`${themeStyles.glassBtn} border w-10 h-10 rounded-2xl flex items-center justify-center transition-all disabled:opacity-50`}
            >
              <svg className={`w-5 h-5 ${themeStyles.iconColor} ${isRefreshing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          )}
        </div>
      </header>

      {/* Main Content Areas */}
      <main className="relative w-full h-full pt-24 pb-32 overflow-hidden z-10">
        {activeTab === 'home' ? (
          <div 
            className="relative w-full h-full cursor-grab active:cursor-grabbing"
            onTouchStart={(e) => onDragStart(e.touches[0].clientX)}
            onTouchEnd={(e) => onDragEnd(e.changedTouches[0].clientX)}
            onMouseDown={(e) => onDragStart(e.clientX)}
            onMouseUp={(e) => onDragEnd(e.clientX)}
          >
            {isLoading && questions.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <div className="w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <div className={`w-full h-full transition-all duration-700 ${isRefreshing ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                {questions.map(q => <QuestionBubble key={q.id} question={q} onClick={handleBubbleClick} onLongPress={handleLongPress} isDarkMode={isDarkMode} />)}
              </div>
            )}
            
            <div className="absolute inset-x-0 bottom-1 flex justify-center pointer-events-none opacity-50">
              <div className={`text-[11px] font-bold tracking-[0.25em] uppercase ${isDarkMode ? 'text-white/80' : 'text-slate-600'}`}>
                ← 左右滑动 发现更多 →
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col">
            {/* Conditional Sub-Tabs for Friends and Mine Tab */}
            {activeTab === 'friends' && renderSubTabs(friendsSubTab, setFriendsSubTab)}
            {activeTab === 'mine' && renderSubTabs(mineSubTab, setMineSubTab)}

            <div 
              ref={scrollContainerRef}
              onMouseDown={onListDragStart}
              className="w-full h-full overflow-y-auto px-6 custom-scrollbar animate-in slide-in-from-bottom-4 duration-500 cursor-grab active:cursor-grabbing select-none"
            >
              {questions
                .filter(q => {
                  if (activeTab === 'friends') {
                    return friendsSubTab === 'answers' ? q.watcherCount > 25 : true;
                  }
                  return true;
                })
                .map((q, i) => {
                  const isMineTab = activeTab === 'mine';
                  const isAnswerSubTab = isMineTab && mineSubTab === 'answers';
                  const isFriendsTab = activeTab === 'friends';
                  const isFriendsAnswerSubTab = isFriendsTab && friendsSubTab === 'answers';
                  
                  if (isFriendsAnswerSubTab) {
                    return (
                      <AnswerCardFriend
                        key={`${activeTab}-${friendsSubTab}-${q.id}`}
                        question={q}
                        answerText={q.sampleAnswer || "Hi，想必明年的你已经顺利成为一个职场大人了吧。就是不知道明年的你会是在哪里呢？今年的我这几个月真的好忙呀，但是我相信这是必须经历的。希望现在我的辛苦能让未来的你轻松一些。第一年虽然很忙碌很辛苦，但是赚到了钱实现经济独立是一件很了不起的事情呢！在此先恭喜一下你，然后希望你可以继续努力，越来越好！"}
                        isDarkMode={isDarkMode}
                        onClick={handleCardClick}
                      />
                    );
                  }

                  if (isAnswerSubTab) {
                    const fallbackAnswers = [
                      "嘿，一年后的你：先给自己一个深呼吸。别把所有责任都揽在身上，你已经很努力了。工作重要，但你更重要；累了就慢一点，休息不是退步。愿你有底气说不，也有热爱抬头看云。记得温柔对待自己。",
                      "我希望一年后的你，仍保留一点天真和热烈：遇到好风景会停下，听到喜欢的歌会心动。就算在新城市或新岗位里不安，也请相信自己会越来越熟练。好好吃饭睡觉，给自己小奖励。你已经做得很好。"
                    ];

                    return (
                      <AnswerCardMine 
                        key={`${activeTab}-${isMineTab ? mineSubTab : friendsSubTab}-${q.id}`}
                        question={q}
                        answerText={q.sampleAnswer || fallbackAnswers[i] || "在这里写下你的共鸣..."}
                        isDarkMode={isDarkMode}
                        onClick={handleCardClick}
                      />
                    );
                  }

                  return (
                    <QuestionCard 
                      key={`${activeTab}-${isMineTab ? mineSubTab : friendsSubTab}-${q.id}`} 
                      question={{
                        ...q, 
                        asker: isMineTab ? { name: "YOLO", avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=cat&backgroundColor=ffffff" } : q.asker
                      }} 
                      isDarkMode={isDarkMode} 
                      onClick={handleCardClick} 
                    />
                  );
                })}
              <div className="h-24" />
            </div>
          </div>
        )}
      </main>

      {/* Bottom Plus Button */}
      <div className="fixed bottom-24 right-8 z-[110]">
        <button 
          onClick={handleAskQuestion}
          className="w-14 h-14 bg-white text-slate-800 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 active:scale-90 border border-slate-100"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v12m6-6H6"/></svg>
        </button>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className={`fixed bottom-0 left-0 right-0 h-20 flex items-center justify-around px-4 z-[100] backdrop-blur-2xl border-t ${isDarkMode ? 'border-white/5 bg-[#1D1B26]/90' : 'border-slate-100 bg-white/90'}`}>
        <button 
          onClick={() => setActiveTab('friends')}
          className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'friends' ? themeStyles.navActive : 'text-slate-400'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          <span className="text-[10px] font-bold">好友</span>
        </button>

        <button 
          onClick={() => setActiveTab('home')}
          className={`relative -top-4 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all ${activeTab === 'home' ? 'bg-indigo-600 text-white scale-110' : 'bg-slate-100 text-slate-400'}`}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </button>

        <button 
          onClick={() => setActiveTab('mine')}
          className={`flex flex-col items-center space-y-1 transition-all ${activeTab === 'mine' ? themeStyles.navActive : 'text-slate-400'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span className="text-[10px] font-bold">我的</span>
        </button>
      </nav>

      {/* Pages & Modals */}
      {selectedQuestion && (
        <QuestionDetail 
          question={selectedQuestion} 
          isDarkMode={isDarkMode} 
          onBack={() => setSelectedQuestion(null)} 
        />
      )}
      {answeringQuestion && (
        <AnswerModal 
          question={answeringQuestion}
          isDarkMode={isDarkMode}
          onClose={() => setAnsweringQuestion(null)}
          onSubmit={handleAnswerSubmit}
        />
      )}
      {contextMenuQuestion && (
        <ContextMenu question={contextMenuQuestion} onDismiss={() => {}} onRecommend={() => {}} onClose={() => setContextMenuQuestion(null)} />
      )}
    </div>
  );
};

export default App;
