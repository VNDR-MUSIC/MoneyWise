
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

const moveFundsSchema = z.object({
  amount: z.number().positive(),
  direction: z.enum(['toSavings', 'fromSavings']),
});

async function getAuthenticatedUser(): Promise<DecodedIdToken> {
    const authorization = headers().get('Authorization');
    if (authorization?.startsWith('Bearer ')) {
      const idToken = authorization.split('Bearer ')[1];
      try {
        const decodedToken = await auth.verifyIdToken(idToken);
        return decodedToken;
      } catch (error) {
        console.error('Error verifying ID token:', error);
        throw new Error('Unauthorized');
      }
    }
    throw new Error('Unauthorized: No token provided.');
}


export async function moveFunds(formData: unknown) {
  let userToken;
  try {
    userToken = await getAuthenticatedUser();
  } catch (e: any) {
    return { success: false, error: e.message };
  }

  const result = moveFundsSchema.safeParse(formData);

  if (!result.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  const { amount, direction } = result.data;
  const userRef = db.collection('users').doc(userToken.uid);

  try {
    await db.runTransaction(async (t) => {
        const userDoc = await t.get(userRef);
        if (!userDoc.exists) {
            throw new Error('User not found.');
        }

        const balances = userDoc.data()?.balances || { spending: 0, savings: 0, investments: 0 };
        
        let newSpending, newSavings;

        if (direction === 'toSavings') {
            if (balances.spending < amount) {
                throw new Error('Insufficient spending balance.');
            }
            newSpending = balances.spending - amount;
            newSavings = balances.savings + amount;
        } else { // fromSavings
            if (balances.savings < amount) {
                throw new Error('Insufficient savings balance.');
            }
            newSpending = balances.spending + amount;
            newSavings = balances.savings - amount;
        }

        t.update(userRef, { 
            'balances.spending': newSpending,
            'balances.savings': newSavings
        });
    });

    return { success: true };
  } catch (error: any) {
    console.error('Error moving funds:', error);
    return { success: false, error: error.message };
  }
}

    