
'use server';

import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { z } from 'zod';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';

if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

const transactionSchema = z.object({
    userId: z.string(),
    amount: z.number(),
    description: z.string().min(1),
    category: z.enum(['Rewards', 'Chores', 'Transfer', 'Purchase', 'Deposit', 'Payroll', 'Interest', 'Withdrawal']),
});

async function verifyAdmin(): Promise<DecodedIdToken> {
    const authorization = headers().get('Authorization');
    if (authorization?.startsWith('Bearer ')) {
      const idToken = authorization.split('Bearer ')[1];
      try {
        const decodedToken = await auth.verifyIdToken(idToken);
        const userDoc = await db.collection('users').doc(decodedToken.uid).get();
        const userRole = userDoc.data()?.role;

        if (userRole === 'admin' || userRole === 'superadmin' || userRole === 'partner') {
            return decodedToken;
        }
        throw new Error('Unauthorized: User is not an admin or partner.');

      } catch (error) {
        console.error('Error verifying ID token or role:', error);
        throw new Error('Unauthorized');
      }
    }
    throw new Error('Unauthorized: No token provided.');
}


export async function makeTransaction(formData: unknown) {
  let adminUser;
  try {
    adminUser = await verifyAdmin();
  } catch(e: any) {
    return { success: false, error: e.message };
  }

  const result = transactionSchema.safeParse(formData);

  if (!result.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  const { userId, amount, description, category } = result.data;
  
  const userRef = db.collection('users').doc(userId);
  const transactionCollectionRef = db.collection('transactions');

  try {
    // Use a Firestore transaction to ensure atomicity
    await db.runTransaction(async (t) => {
        const userDoc = await t.get(userRef);
        if (!userDoc.exists) {
            throw new Error('User not found');
        }

        const currentBalance = userDoc.data()?.balances?.spending || 0;
        const newBalance = currentBalance + amount;

        if (newBalance < 0) {
            throw new Error('Insufficient funds for this deduction.');
        }

        // 1. Update user's spending balance
        t.update(userRef, { 'balances.spending': newBalance });

        // 2. Create a new transaction document in the top-level collection
        const newTransactionRef = transactionCollectionRef.doc();
        t.set(newTransactionRef, {
            id: newTransactionRef.id,
            timestamp: new Date().toISOString(),
            date: new Date().toISOString(),
            description,
            amount: Math.abs(amount),
            type: amount > 0 ? 'deposit' : 'deduction',
            status: 'completed',
            category,
            fromUid: adminUser.uid,
            toUid: userId,
            userId,
        });
    });

    return { success: true };
  } catch (error: any) {
    console.error('Error making transaction:', error);
    return { success: false, error: error.message };
  }
}
