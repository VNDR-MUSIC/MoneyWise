'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { z } from 'zod';
import { randomBytes } from 'crypto';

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


const createCodeSchema = z.object({
    value: z.coerce.number().positive({ message: 'Value must be a positive number.' }),
});

// Function to generate a random, easy-to-read alphanumeric code
function generateRandomCode(length = 8): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Avoid ambiguous characters like I, O, 0, 1
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}


export async function createRedeemableCode(formData: unknown) {
    let adminUser;
    try {
        adminUser = await verifyAdmin();
    } catch (e: any) {
        return { success: false, error: e.message };
    }

    const result = createCodeSchema.safeParse(formData);
    if (!result.success) {
        return { success: false, error: 'Invalid data provided.' };
    }
    
    const { value } = result.data;
    const partnerId = adminUser.uid; 
    const newCode = generateRandomCode();

    try {
        const docRef = await db.collection('redeemableCodes').add({
            code: newCode,
            value,
            status: 'active',
            partnerId,
            createdAt: new Date().toISOString(),
        });
        return { success: true, code: { id: docRef.id, code: newCode, value, status: 'active' } };
    } catch(error: any) {
        console.error("Error creating redeemable code: ", error);
        return { success: false, error: "Failed to create code in database."}
    }
}