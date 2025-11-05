export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'student' | 'parent' | 'teacher' | 'admin' | 'superadmin';
  balance: number;
  status: 'active' | 'suspended';
};

export type Transaction = {
  id: string;
  date: string; // Should be ISO string
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  category: 'Rewards' | 'Chores' | 'Transfer' | 'Purchase' | 'Deposit' | 'Payroll' | 'Interest';
  userId: string;
};

export type Chore = {
  id: string;
  title: string;
  description: string;
  reward: number;
  status: 'pending' | 'completed' | 'approved';
  userId: string;
  assignerId?: string;
};
