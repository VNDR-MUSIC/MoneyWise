'use server';

import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { z } from 'zod';
import { headers } from 'next/headers';

if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

const SUPER_ADMIN_UID = 'Qo5XDQqvLegs7MrkLd0NOvsJokr2';

const transactionSchema = z.object({
    userId: z.string(),
    amount: z.number(),
    description: z.string().min(1),
    category: z.enum(['Rewards', 'Chores', 'Transfer', 'Purchase', 'Deposit', 'Payroll', 'Interest', 'Withdrawal']),
});

async function verifySuperAdmin() {
    const authorization = headers().get('Authorization');
    if (authorization?.startsWith('Bearer ')) {
      const idToken = authorization.split('Bearer ')[1];
      try {
        const decodedToken = await auth.verifyIdToken(idToken);
        if (decodedToken.uid !== SUPER_ADMIN_UID) {
          throw new Error('Unauthorized');
        }
        return true;
      } catch (error) {
        console.error('Error verifying ID token:', error);
        throw new Error('Unauthorized');
      }
    }
    throw new Error('Unauthorized');
}


export async function makeTransaction(formData: unknown) {
  try {
    await verifySuperAdmin();
  } catch(e: any) {
    return { success: false, error: e.message };
  }

  const result = transactionSchema.safeParse(formData);

  if (!result.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  const { userId, amount, description, category } = result.data;
  
  const userRef = db.collection('users').doc(userId);
  const transactionRef = userRef.collection('transactions');

  try {
    // Use a Firestore transaction to ensure atomicity
    await db.runTransaction(async (t) => {
        const userDoc = await t.get(userRef);
        if (!userDoc.exists) {
            throw new Error('User not found');
        }

        const newBalance = (userDoc.data()?.balance || 0) + amount;

        if (newBalance < 0) {
            throw new Error('Insufficient funds for this deduction.');
        }

        // 1. Update user's balance
        t.update(userRef, { balance: newBalance });

        // 2. Create a new transaction document
        t.set(transactionRef.doc(), {
            date: new Date().toISOString(),
            description,
            amount: Math.abs(amount),
            type: amount > 0 ? 'credit' : 'debit',
            category,
            userId,
        });
    });

    return { success: true };
  } catch (error: any) {
    console.error('Error making transaction:', error);
    return { success: false, error: error.message };
  }
}
