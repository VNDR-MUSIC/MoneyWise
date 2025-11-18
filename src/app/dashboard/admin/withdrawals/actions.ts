
'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import type { User, WithdrawalRequest } from '@/lib/types';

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

export async function updateWithdrawalRequest(requestId: string, status: 'approved' | 'rejected') {
  let adminUser;
  try {
    adminUser = await verifyAdmin();
  } catch (e: any) {
    return { success: false, error: e.message };
  }

  const requestRef = db.collection('withdrawalRequests').doc(requestId);

  try {
    await db.runTransaction(async (t) => {
      const requestDoc = await t.get(requestRef);
      if (!requestDoc.exists) {
        throw new Error('Withdrawal request not found.');
      }
      const request = requestDoc.data() as WithdrawalRequest;

      if (request.status !== 'pending') {
        throw new Error('This request has already been processed.');
      }

      // Update the request status
      t.update(requestRef, {
        status,
        reviewedAt: new Date().toISOString(),
        reviewerId: adminUser.uid,
      });

      // If approved, deduct from user's balance and create a transaction
      if (status === 'approved') {
        const userRef = db.collection('users').doc(request.userId);
        const userDoc = await t.get(userRef);
        if (!userDoc.exists) {
          throw new Error('User associated with the request not found.');
        }

        const user = userDoc.data() as User;
        const currentBalance = user.balances?.spending || 0;

        if (currentBalance < request.amount) {
          // If balance is insufficient, reject the request instead of failing
          t.update(requestRef, { status: 'rejected', notes: 'Rejected due to insufficient funds at time of approval.' });
          throw new Error('Insufficient funds. Request has been automatically rejected.');
        }

        const newBalance = currentBalance - request.amount;
        t.update(userRef, { 'balances.spending': newBalance });

        // Create a corresponding transaction log
        const transactionRef = db.collection('transactions').doc();
        t.set(transactionRef, {
          id: transactionRef.id,
          timestamp: new Date().toISOString(),
          date: new Date().toISOString(),
          description: `Withdrawal of ${request.amount.toFixed(2)} VSD`,
          amount: request.amount,
          type: 'deduction',
          status: 'completed',
          category: 'Withdrawal',
          fromUid: request.userId,
          toUid: adminUser.uid, // The admin approved it
          userId: request.userId,
        });
      }
    });

    return { success: true };
  } catch (error: any) {
    console.error('Error updating withdrawal request:', error);
    return { success: false, error: error.message };
  }
}
