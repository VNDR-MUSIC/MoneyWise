import type { User, Transaction, Chore } from './types';

// This file contains MOCK data for development and prototyping.
// In the final application, this data will be fetched from Firestore.
// The current setup uses this for UI structure before full Firebase integration.


// Example Student User
export const user: User = {
  id: 'usr_student_1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/10/200/200',
  role: 'student',
  balance: 1250.75,
  status: 'active',
};

// Example Parent User
export const parentUser: User = {
  id: 'usr_parent_1',
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/11/200/200',
  role: 'parent',
  balance: 0, // Parents might not have a VSD balance
  status: 'active',
};

// Example Admin/Teacher User
export const adminUser: User = {
  id: 'usr_admin_1',
  name: 'Dr. Evelyn Reed',
  email: 'e.reed@school.edu',
  avatarUrl: 'https://picsum.photos/seed/12/200/200',
  role: 'admin',
  balance: 0,
  status: 'active',
};

// For the admin dashboard view
export const allUsers: User[] = [
    { ...user, name: 'Alex Doe (Student)' },
    { ...parentUser, name: "Jane Doe (Parent)"},
    { id: 'usr_student_2', name: 'Ben Smith', email: 'ben.s@example.com', avatarUrl: 'https://picsum.photos/seed/13/200/200', role: 'student', balance: 450.00, status: 'active' },
    { id: 'usr_student_3', name: 'Casey Johnson', email: 'casey.j@example.com', avatarUrl: 'https://picsum.photos/seed/14/200/200', role: 'student', balance: 812.20, status: 'suspended' },
];



export const transactions: Transaction[] = [
  { id: 'txn_1', date: new Date('2024-07-22T10:00:00Z').toISOString(), description: 'Reward: "Intro to Saving"', amount: 50, type: 'credit', category: 'Rewards', userId: user.id },
  { id: 'txn_2', date: new Date('2024-07-21T14:30:00Z').toISOString(), description: 'Chore: "Clean your room"', amount: 25, type: 'credit', category: 'Chores', userId: user.id },
  { id: 'txn_3', date: new Date('2024-07-20T12:00:00Z').toISOString(), description: 'Purchase: School Store', amount: 15.50, type: 'debit', category: 'Purchase', userId: user.id },
  { id: 'txn_4', date: new Date('2024-07-19T09:00:00Z').toISOString(), description: 'Deposit from Parent', amount: 100, type: 'credit', category: 'Deposit', userId: user.id },
  { id: 'txn_5', date: new Date('2024-07-18T17:00:00Z').toISOString(), description: 'Chore: "Walk the dog"', amount: 10, type: 'credit', category: 'Chores', userId: user.id },
  { id: 'txn_6', date: new Date('2024-07-17T13:45:00Z').toISOString(), description: 'Purchase: Vending Machine', amount: 5.25, type: 'debit', category: 'Purchase', userId: user.id },
  { id: 'txn_7', date: new Date('2024-07-16T11:00:00Z').toISOString(), description: 'Reward: "Budgeting Basics"', amount: 50, type: 'credit', category: 'Rewards', userId: user.id },
];

export const chores: Chore[] = [
  { id: 'chore_1', title: 'Do the dishes', description: 'Wash and dry all the dishes from dinner.', reward: 15, status: 'pending', userId: user.id },
  { id: 'chore_2', title: 'Take out the trash', description: 'Empty all trash cans and take the bins to the curb.', reward: 10, status: 'pending', userId: user.id },
  { id: 'chore_3', title: 'Finish math homework', description: 'Complete all problems in Chapter 5.', reward: 30, status: 'pending', userId: user.id },
  { id: 'chore_4', title: 'Clean your room', description: 'Tidy up, make your bed, and put away your clothes.', reward: 25, status: 'completed', userId: user.id },
  { id: 'chore_5', title: 'Walk the dog', description: 'Take the dog for a 30-minute walk.', reward: 10, status: 'completed', userId: user.id },
];

export const completedModules: string[] = [
  'Introduction to VSD Tokens',
  'What is Money?',
  'Intro to Saving',
  'Budgeting Basics'
];
