'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import type { User, RedeemableCode } from '@/lib/types';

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

export async function redeemCodeByValue(code: string) {
  let userToken;
  try {
    userToken = await getAuthenticatedUser();
  } catch (e: any) {
    return { success: false, error: e.message };
  }

  const codeQuery = db.collection('redeemableCodes').where('code', '==', code).limit(1);

  try {
    let redeemedValue = 0;
    
    await db.runTransaction(async (t) => {
      const codeSnapshot = await t.get(codeQuery);
      if (codeSnapshot.empty) {
        throw new Error('Invalid or non-existent code.');
      }

      const codeDoc = codeSnapshot.docs[0];
      const codeData = codeDoc.data() as RedeemableCode;
      
      if (codeData.status !== 'active') {
        throw new Error('This code has already been redeemed.');
      }
      
      redeemedValue = codeData.value;
      const userRef = db.collection('users').doc(userToken.uid);
      const userDoc = await t.get(userRef);

      if (!userDoc.exists) {
        throw new Error('User profile not found.');
      }
      
      const userData = userDoc.data() as User;
      const currentBalance = userData.balances.spending || 0;
      const newBalance = currentBalance + redeemedValue;
      
      // 1. Update user balance
      t.update(userRef, { 'balances.spending': newBalance });
      
      // 2. Mark code as redeemed
      t.update(codeDoc.ref, {
        status: 'redeemed',
        redeemedBy: userToken.uid,
        redeemedAt: new Date().toISOString(),
      });
      
      // 3. Create a transaction log
      const transactionRef = db.collection('transactions').doc();
        t.set(transactionRef, {
            id: transactionRef.id,
            timestamp: new Date().toISOString(),
            date: new Date().toISOString(),
            description: `Redeemed Code: ${code}`,
            amount: redeemedValue,
            type: 'deposit',
            status: 'completed',
            category: 'Deposit',
            fromUid: 'platform',
            toUid: userToken.uid,
            userId: userToken.uid,
        });
    });

    return { success: true, value: redeemedValue };

  } catch (error: any) {
    console.error('Error redeeming code:', error);
    return { success: false, error: error.message };
  }
}
