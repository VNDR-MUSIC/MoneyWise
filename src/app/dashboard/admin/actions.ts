'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { z } from 'zod';
import { headers } from 'next/headers';

if (getApps().length === 0) {
  initializeApp();
}

const db = getFirestore();
const auth = getAuth();

const SUPER_ADMIN_UID = 'Qo5XDQqvLegs7MrkLd0NOvsJokr2';

const createUserSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['student', 'parent', 'teacher', 'admin']),
    balance: z.number().min(0),
});

async function verifySuperAdmin() {
    const authorization = headers().get('Authorization');
    if (authorization?.startsWith('Bearer ')) {
      const idToken = authorization.split('Bearer ')[1];
      try {
        const decodedToken = await auth.verifyIdToken(idToken);
        if (decodedToken.uid !== SUPER_ADMIN_UID) {
          throw new Error('Unauthorized');
        }
        return true;
      } catch (error) {
        console.error('Error verifying ID token:', error);
        throw new Error('Unauthorized');
      }
    }
    throw new Error('Unauthorized');
}

export async function createUser(formData: unknown) {
  try {
    await verifySuperAdmin();
  } catch(e: any) {
    return { success: false, error: e.message };
  }
  
  const result = createUserSchema.safeParse(formData);

  if (!result.success) {
    return { success: false, error: 'Invalid data provided.' };
  }

  const { email, password, name, role, balance } = result.data;

  try {
    // 1. Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: name,
    });

    // 2. Create user document in Firestore
    await db.collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      name,
      email,
      role,
      balance,
      status: 'active',
      createdAt: new Date().toISOString(),
    });

    return { success: true, userId: userRecord.uid };
  } catch (error: any) {
    // If user creation fails, you might want to clean up if needed
    // (e.g., delete auth user if Firestore write fails)
    console.error('Error creating user:', error);
    return { success: false, error: error.message };
  }
}
