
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


export async function completeChore(choreId: string) {
  let userToken;
  try {
    userToken = await getAuthenticatedUser();
  } catch (e: any) {
    return { success: false, error: e.message };
  }

  const choreRef = db.collection('chores').doc(choreId);

  try {
    const choreDoc = await choreRef.get();
    if (!choreDoc.exists) {
        return { success: false, error: "Chore not found." };
    }
    if (choreDoc.data()?.status !== 'active') {
        return { success: false, error: "This chore is not available for completion."}
    }

    await choreRef.update({
        status: 'pending_approval',
        userId: userToken.uid,
        userName: userToken.name || userToken.email,
    });
    
    return { success: true };
  } catch (error: any) {
    console.error('Error completing chore:', error);
    return { success: false, error: 'Could not submit your chore at this time.' };
  }
}

    