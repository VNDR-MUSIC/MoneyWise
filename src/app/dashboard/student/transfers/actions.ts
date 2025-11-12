
'use server';

import { getFirestore, FieldValue } from 'firebase-admin/firestore';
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

const transferSchema = z.object({
  recipientEmail: z.string().email(),
  amount: z.number().positive(),
  memo: z.string().optional(),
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


export async function transferVSD(formData: unknown) {
  let senderToken;
  try {
    senderToken = await getAuthenticatedUser();
  } catch (e: any) {
    return { success: false, error: e.message };
  }

  const result = transferSchema.safeParse(formData);

  if (!result.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  const { recipientEmail, amount, memo } = result.data;
  
  const senderRef = db.collection('users').doc(senderToken.uid);
  
  // Find recipient by email
  const recipientQuery = db.collection('users').where('email', '==', recipientEmail).limit(1);

  try {
    await db.runTransaction(async (t) => {
        const senderDoc = await t.get(senderRef);
        if (!senderDoc.exists) {
            throw new Error('Sender not found.');
        }

        const senderData = senderDoc.data() as User;
        if ((senderData?.balances.spending || 0) < amount) {
            throw new Error('Insufficient funds.');
        }

        const recipientSnapshot = await t.get(recipientQuery);
        if (recipientSnapshot.empty) {
            throw new Error('Recipient not found.');
        }
        const recipientDoc = recipientSnapshot.docs[0];
        const recipientRef = recipientDoc.ref;
        const recipientData = recipientDoc.data() as User;
        
        if(senderDoc.id === recipientDoc.id) {
            throw new Error('Cannot transfer to yourself.');
        }

        // Update balances
        const newSenderBalance = (senderData?.balances.spending || 0) - amount;
        const newRecipientBalance = (recipientData?.balances.spending || 0) + amount;

        t.update(senderRef, { 'balances.spending': newSenderBalance });
        t.update(recipientRef, { 'balances.spending': newRecipientBalance });

        // Create transaction logs
        const now = new Date().toISOString();
        const senderTransactionRef = db.collection('transactions').doc();
        t.set(senderTransactionRef, {
            id: senderTransactionRef.id,
            timestamp: now,
            date: now,
            description: `Transfer to ${recipientData.name || recipientEmail}${memo ? `: ${memo}` : ''}`,
            amount: amount,
            type: 'deduction',
            status: 'completed',
            category: 'Transfer',
            fromUid: senderToken.uid,
            toUid: recipientDoc.id,
            userId: senderToken.uid, // For sender's view
        });

        const recipientTransactionRef = db.collection('transactions').doc();
        t.set(recipientTransactionRef, {
            id: recipientTransactionRef.id,
            timestamp: now,
            date: now,
            description: `Transfer from ${senderData?.name || senderToken.email}${memo ? `: ${memo}` : ''}`,
            amount: amount,
            type: 'deposit',
            status: 'completed',
            category: 'Transfer',
            fromUid: senderToken.uid,
            toUid: recipientDoc.id,
            userId: recipientDoc.id, // For recipient's view
        });
    });

    return { success: true };
  } catch (error: any) {
    console.error('Error transferring VSD:', error);
    return { success: false, error: error.message };
  }
}

    