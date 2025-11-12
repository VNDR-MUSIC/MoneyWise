
'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { z } from 'zod';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import type { User } from '@/lib/types';

if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

const withdrawalSchema = z.object({
  amount: z.number().positive(),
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

export async function createWithdrawalRequest(formData: unknown) {
  let userToken;
  try {
    userToken = await getAuthenticatedUser();
  } catch (e: any) {
    return { success: false, error: e.message };
  }

  const result = withdrawalSchema.safeParse(formData);

  if (!result.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  const { amount } = result.data;
  
  const userRef = db.collection('users').doc(userToken.uid);
  const requestsRef = db.collection('withdrawalRequests');

  try {
    const userDoc = await userRef.get();
    if (!userDoc.exists) {
        return { success: false, error: "User profile not found." };
    }
    const userData = userDoc.data() as User;
    if ( (userData?.balances.spending || 0) < amount) {
        return { success: false, error: "Insufficient spending balance." };
    }
    
    await requestsRef.add({
        userId: userToken.uid,
        userName: userData?.name || 'N/A',
        amount: amount,
        status: 'pending' as const,
        requestedAt: new Date().toISOString(),
    });

    return { success: true };
  } catch (error: any) {
    console.error('Error creating withdrawal request:', error);
    return { success: false, error: 'Could not submit your request at this time.' };
  }
}

    