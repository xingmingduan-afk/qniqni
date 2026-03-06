
export interface Question {
  id: string;
  text: string;
  watcherCount: number;
  color: string;
  position: { x: number; y: number };
  asker: {
    name: string;
    avatar: string;
  };
  sampleAnswer?: string; // Add specific answer content for each question
  recommendedBy?: string; // Name of the friend who recommended it
  isSinking?: boolean;
  isPopping?: boolean;
  isOfficial?: boolean;
  isFriendQuestion?: boolean;
  isLatest?: boolean;
}

export interface Answer {
  id: string;
  questionId: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  // Modified to number | string to allow both raw timestamps and formatted strings like "1小时前"
  timestamp: number | string;
  likes: number;
  // Added meTooCount for "me too" interaction support
  meTooCount?: number;
}
