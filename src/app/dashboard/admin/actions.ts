'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps, App } from 'firebase-admin/app';
import { z } from 'zod';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';

if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

const createUserSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['student', 'parent', 'teacher', 'admin', 'partner', 'end-user']),
    balance: z.number().min(0),
});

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

export async function createUser(formData: unknown) {
  try {
    await verifyAdmin();
  } catch(e: any) {
    return { success: false, error: e.message };
  }
  
  const result = createUserSchema.safeParse(formData);

  if (!result.success) {
    const errorMessages = result.error.errors.map(e => e.message).join(', ');
    return { success: false, error: `Invalid data provided: ${errorMessages}` };
  }

  const { email, password, name, role, balance } = result.data;

  try {
    // 1. Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: name,
    });

    // 2. Set custom claim for role-based access
    await auth.setCustomUserClaims(userRecord.uid, { role });

    // 3. Create user document in Firestore
    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      name,
      email,
      role,
      balances: {
          spending: balance,
          savings: 0,
          investments: 0,
      },
      balance: balance, // Maintain for backward compatibility for now
      status: 'active',
      createdAt: new Date().toISOString(),
    });

    return { success: true, userId: userRecord.uid };
  } catch (error: any) {
    console.error('Error creating user:', error);
    return { success: false, error: error.message };
  }
}
