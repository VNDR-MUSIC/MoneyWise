
'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';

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

        if (userRole === 'admin' || userRole === 'superadmin') {
            return decodedToken;
        }
        throw new Error('Unauthorized: User is not an admin.');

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
    // In a real transaction, you would run this as a DB transaction
    // to deduct the balance from the user's account if approved.
    await requestRef.update({
      status,
      reviewedAt: new Date().toISOString(),
      reviewerId: adminUser.uid,
    });
    return { success: true };
  } catch (error: any) {
    console.error('Error updating withdrawal request:', error);
    return { success: false, error: 'Failed to update the request in the database.' };
  }
}

    