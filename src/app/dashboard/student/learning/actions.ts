
'use server';

import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import type { LearningModule, User } from '@/lib/types';

if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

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


export async function completeModule(moduleId: string) {
  let userToken;
  try {
    userToken = await getAuthenticatedUser();
  } catch (e: any) {
    return { success: false, error: e.message };
  }

  const moduleRef = db.collection('learningModules').doc(moduleId);
  const userRef = db.collection('users').doc(userToken.uid);

  try {
    await db.runTransaction(async (t) => {
        const moduleDoc = await t.get(moduleRef);
        if (!moduleDoc.exists) {
            throw new Error('Learning module not found');
        }
        const module = moduleDoc.data() as LearningModule;

        if (module.completedBy?.includes(userToken.uid)) {
            throw new Error('You have already completed this module.');
        }

        const userDoc = await t.get(userRef);
        if (!userDoc.exists) {
            throw new Error('User to be rewarded not found.');
        }
        const user = userDoc.data() as User;
        
        // 1. Add user to completedBy array
        t.update(moduleRef, { completedBy: FieldValue.arrayUnion(userToken.uid) });

        // 2. Update user's spending balance
        const currentSpendingBalance = user.balances?.spending || 0;
        const newSpendingBalance = currentSpendingBalance + module.pointsReward;
        t.update(userRef, { 'balances.spending': newSpendingBalance });

        // 3. Create a transaction for the reward
        const transactionRef = db.collection('transactions').doc();
        t.set(transactionRef, {
            id: transactionRef.id,
            timestamp: new Date().toISOString(),
            date: new Date().toISOString(),
            description: `Reward: ${module.title}`,
            amount: module.pointsReward,
            type: 'deposit',
            status: 'completed',
            category: 'Rewards',
            fromUid: 'platform',
            toUid: userToken.uid,
            userId: userToken.uid,
        });
    });
    return { success: true };
  } catch (error: any) {
    console.error('Error completing module:', error);
    return { success: false, error: error.message };
  }
}

    