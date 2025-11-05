import type { User, Transaction, Chore } from './types';

// This is mock data. In a real application, you would fetch this based on the logged-in user.
// We can simulate different user roles by changing the user object.

// Example Student User
export const user: User = {
  id: 'usr_student_1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/10/200/200',
  role: 'student',
  balance: 1250.75,
};

// Example Parent User
/*
export const user: User = {
  id: 'usr_parent_1',
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/11/200/200',
  role: 'parent',
  balance: 0, // Parents might not have a VSD balance
};
*/

// Example Admin/Teacher User
/*
export const user: User = {
  id: 'usr_admin_1',
  name: 'Dr. Evelyn Reed',
  email: 'e.reed@school.edu',
  avatarUrl: 'https://picsum.photos/seed/12/200/200',
  role: 'admin',
  balance: 0,
};
*/


export const transactions: Transaction[] = [
  { id: 'txn_1', date: '2024-07-22', description: 'Reward: "Intro to Saving"', amount: 50, type: 'credit', category: 'Rewards' },
  { id: 'txn_2', date: '2024-07-21', description: 'Chore: "Clean your room"', amount: 25, type: 'credit', category: 'Chores' },
  { id: 'txn_3', date: '2024-07-20', description: 'Purchase: School Store', amount: -15.50, type: 'debit', category: 'Purchase' },
  { id: 'txn_4', date: '2024-07-19', description: 'Deposit from Parent', amount: 100, type: 'credit', category: 'Deposit' },
  { id: 'txn_5', date: '2024-07-18', description: 'Chore: "Walk the dog"', amount: 10, type: 'credit', category: 'Chores' },
  { id: 'txn_6', date: '2024-07-17', description: 'Purchase: Vending Machine', amount: -5.25, type: 'debit', category: 'Purchase' },
  { id: 'txn_7', date: '2024-07-16', description: 'Reward: "Budgeting Basics"', amount: 50, type: 'credit', category: 'Rewards' },
];

export const chores: Chore[] = [
  { id: 'chore_1', title: 'Do the dishes', description: 'Wash and dry all the dishes from dinner.', reward: 15, status: 'pending' },
  { id: 'chore_2', title: 'Take out the trash', description: 'Empty all trash cans and take the bins to the curb.', reward: 10, status: 'pending' },
  { id: 'chore_3', title: 'Finish math homework', description: 'Complete all problems in Chapter 5.', reward: 30, status: 'pending' },
  { id: 'chore_4', title: 'Clean your room', description: 'Tidy up, make your bed, and put away your clothes.', reward: 25, status: 'completed' },
  { id: 'chore_5', title: 'Walk the dog', description: 'Take the dog for a 30-minute walk.', reward: 10, status: 'completed' },
];

export const completedModules: string[] = [
  'Introduction to VSD Tokens',
  'What is Money?',
  'Intro to Saving',
  'Budgeting Basics'
];
