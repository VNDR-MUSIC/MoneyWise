
'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import type { User } from '@/lib/types';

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


export async function payInterest(rate: number) {
  try {
    await verifyAdmin();
  } catch(e: any) {
    return { success: false, error: e.message };
  }

  if (rate <= 0) {
      return { success: false, error: 'Interest rate must be positive.' };
  }

  const usersRef = db.collection('users');
  const usersSnapshot = await usersRef.get();
  
  if (usersSnapshot.empty) {
      return { success: true, usersPaid: 0, totalInterestPaid: 0 };
  }
  
  const batch = db.batch();
  let usersPaid = 0;
  let totalInterestPaid = 0;
  const now = new Date().toISOString();

  usersSnapshot.forEach(doc => {
      const user = doc.data() as User;
      const savings = user.balances?.savings || 0;
      
      if (savings > 0) {
          const interestAmount = savings * rate;
          if (interestAmount > 0.001) { // Only pay if interest is non-trivial
            const newSavings = savings + interestAmount;
            
            batch.update(doc.ref, { 'balances.savings': newSavings });
            
            const transactionRef = db.collection('transactions').doc();
            batch.set(transactionRef, {
                id: transactionRef.id,
                timestamp: now,
                date: now,
                description: `Interest Payout (${(rate * 100).toFixed(2)}%)`,
                amount: interestAmount,
                type: 'deposit',
                status: 'completed',
                category: 'Interest',
                fromUid: 'bank',
                toUid: user.uid,
                userId: user.uid,
            });

            usersPaid++;
            totalInterestPaid += interestAmount;
          }
      }
  });

  try {
    await batch.commit();
    return { success: true, usersPaid, totalInterestPaid };
  } catch(error: any) {
    console.error('Error paying interest:', error);
    return { success: false, error: error.message };
  }
}
