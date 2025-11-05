'use server';

import { getPersonalizedSpendingAdvice } from '@/ai/flows/personalized-spending-advice';
import { completedModules } from '@/lib/data';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import type { Transaction, User } from '@/lib/types';
import { headers } from 'next/headers';
import { DecodedIdToken } from 'firebase-admin/auth';

// Initialize Firebase Admin SDK if not already initialized
if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

async function getAuthenticatedUser(): Promise<DecodedIdToken | null> {
    const authorization = headers().get('Authorization');
    if (authorization?.startsWith('Bearer ')) {
      const idToken = authorization.split('Bearer ')[1];
      try {
        const decodedToken = await auth.verifyIdToken(idToken);
        return decodedToken;
      } catch (error) {
        console.error('Error verifying ID token:', error);
        return null;
      }
    }
    return null;
}


export async function getAdvice() {
  const decodedToken = await getAuthenticatedUser();
  if (!decodedToken) {
    throw new Error('User is not authenticated.');
  }

  const userDoc = await db.collection('users').doc(decodedToken.uid).get();
  if (!userDoc.exists) {
    throw new Error('User profile not found.');
  }
  const user = userDoc.data() as User;

  // Fetch real transaction history from the top-level transactions collection
  const transactionsSnapshot = await db
    .collection('transactions')
    .where('userId', '==', decodedToken.uid)
    .orderBy('timestamp', 'desc')
    .limit(50)
    .get();
  
  const transactions: Transaction[] = transactionsSnapshot.docs.map(doc => doc.data() as Transaction);
  const totalBalance = (user.balances.spending || 0) + (user.balances.savings || 0) + (user.balances.investments || 0);

  const input = {
    completedModules: completedModules, // Still using mock data for this
    transactionHistory: JSON.stringify(transactions.map(t => ({ 
        amount: t.amount, 
        type: t.type,
        category: t.category, 
        description: t.description, 
        date: new Date(t.timestamp).toLocaleDateString()
    }))),
    currentBalance: totalBalance,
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
