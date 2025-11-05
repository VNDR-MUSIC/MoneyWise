'use server';

import { getPersonalizedSpendingAdvice } from '@/ai/flows/personalized-spending-advice';
import { transactions, user, completedModules } from '@/lib/data';

export async function getAdvice() {
  const input = {
    completedModules: completedModules,
    transactionHistory: JSON.stringify(transactions.map(t => ({ amount: t.amount, category: t.category, description: t.description, date: t.date }))),
    currentBalance: user.balance,
  };

  try {
    const advice = await getPersonalizedSpendingAdvice(input);
    return advice;
  } catch (error) {
    console.error('Error getting personalized advice:', error);
    // In a real app, you would handle this error more gracefully
    throw new Error('Could not retrieve AI-powered advice at this time. Please try again later.');
  }
}
