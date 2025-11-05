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

  // Fetch real transaction history
  const transactionsSnapshot = await db
    .collection('users')
    .doc(decodedToken.uid)
    .collection('transactions')
    .orderBy('date', 'desc')
    .limit(50)
    .get();
  
  const transactions: Transaction[] = transactionsSnapshot.docs.map(doc => doc.data() as Transaction);

  const input = {
    completedModules: completedModules,
    transactionHistory: JSON.stringify(transactions.map(t => ({ 
        amount: t.amount, 
        category: t.category, 
        description: t.description, 
        date: new Date(t.date).toLocaleDateString()
    }))),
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
