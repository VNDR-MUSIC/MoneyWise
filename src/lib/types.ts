export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'student' | 'parent' | 'teacher' | 'admin';
  balance: number;
};

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  category: 'Rewards' | 'Chores' | 'Transfer' | 'Purchase' | 'Deposit';
};

export type Chore = {
  id: string;
  title: string;
  description: string;
  reward: number;
  status: 'pending' | 'completed';
};
