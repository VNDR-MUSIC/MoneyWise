'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';

if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

const SUPER_ADMIN_UID = 'Qo5XDQqvLegs7MrkLd0NOvsJokr2';


async function verifySuperAdmin() {
    const authorization = headers().get('Authorization');
    if (authorization?.startsWith('Bearer ')) {
      const idToken = authorization.split('Bearer ')[1];
      try {
        const decodedToken = await auth.verifyIdToken(idToken);
        if (decodedToken.uid !== SUPER_ADMIN_UID) {
          throw new Error('Unauthorized');
        }
        return decodedToken;
      } catch (error) {
        console.error('Error verifying ID token:', error);
        throw new Error('Unauthorized');
      }
    }
    throw new Error('Unauthorized');
}

export async function updateWithdrawalRequest(requestId: string, status: 'approved' | 'rejected') {
  let adminUser;
  try {
    adminUser = await verifySuperAdmin();
  } catch (e: any) {
    return { success: false, error: e.message };
  }

  const requestRef = db.collection('withdrawalRequests').doc(requestId);

  try {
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
