export type BPJuiceItem = {
  id: string;
  time: string;
  name: string;
  ingredients: string[];
  purpose: string;
};

export type BSRoutineItem = {
  id: string;
  time: string;
  name: string;
  details: string;
  iconType: 'drink' | 'food' | 'activity';
};

export interface UserProfile {
  name: string;
  age: string;
  targetBP: string;
  targetBS: string;
}

export interface DailyLog {
  [dateKey: string]: {
    [itemId: string]: boolean;
  };
}