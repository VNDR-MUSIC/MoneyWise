
'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import type { Chore, User } from '@/lib/types';
import { z } from 'zod';

if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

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


export async function approveChore(choreId: string) {
  let adminUser;
  try {
    adminUser = await verifyAdmin();
  } catch(e: any) {
    return { success: false, error: e.message };
  }

  const choreRef = db.collection('chores').doc(choreId);

  try {
    await db.runTransaction(async (t) => {
        const choreDoc = await t.get(choreRef);
        if (!choreDoc.exists) {
            throw new Error('Chore not found');
        }
        const chore = choreDoc.data() as Chore;

        if (chore.status !== 'pending_approval') {
            throw new Error('Chore is not pending approval.');
        }

        if (!chore.userId) {
            throw new Error('Cannot approve chore without an assigned user.');
        }

        const userRef = db.collection('users').doc(chore.userId);
        const userDoc = await t.get(userRef);
        if (!userDoc.exists) {
            throw new Error('User to be rewarded not found.');
        }
        
        const user = userDoc.data() as User;
        const currentSpendingBalance = user.balances?.spending || 0;
        const newSpendingBalance = currentSpendingBalance + chore.rewardVSD;

        // 1. Update chore status
        t.update(choreRef, { status: 'approved' });

        // 2. Update user's spending balance
        t.update(userRef, { 'balances.spending': newSpendingBalance });

        // 3. Create a transaction for the reward
        const transactionRef = db.collection('transactions').doc();
        t.set(transactionRef, {
            id: transactionRef.id,
            timestamp: new Date().toISOString(),
            date: new Date().toISOString(),
            description: `Reward: ${chore.title}`,
            amount: chore.rewardVSD,
            type: 'deposit',
            status: 'completed',
            category: 'Chores',
            fromUid: adminUser.uid,
            toUid: chore.userId,
            userId: chore.userId,
        });
    });
    return { success: true };
  } catch (error: any) {
    console.error('Error approving chore:', error);
    return { success: false, error: error.message };
  }
}

const createChoreSchema = z.object({
    title: z.string().min(3),
    description: z.string().optional(),
    rewardVSD: z.coerce.number().min(0),
});

export async function createChore(formData: unknown) {
    let adminUser;
    try {
        adminUser = await verifyAdmin();
    } catch (e: any) {
        return { success: false, error: e.message };
    }

    const result = createChoreSchema.safeParse(formData);
    if (!result.success) {
        return { success: false, error: 'Invalid chore data.' };
    }
    
    const { title, description, rewardVSD } = result.data;
    const partnerId = adminUser.uid; // The creator is the partner

    try {
        await db.collection('chores').add({
            title,
            description: description || '',
            rewardVSD,
            partnerId,
            status: 'active',
            recurring: false,
        });
        return { success: true };
    } catch(error: any) {
        console.error("Error creating chore: ", error);
        return { success: false, error: "Failed to create chore in database."}
    }
}

    