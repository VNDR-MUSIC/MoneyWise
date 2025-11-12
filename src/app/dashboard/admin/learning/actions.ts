
'use server';

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { initializeApp, getApps } from 'firebase-admin/app';
import { headers } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { z } from 'zod';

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


const createModuleSchema = z.object({
    title: z.string().min(3),
    description: z.string().optional(),
    pointsReward: z.coerce.number().min(0),
});

export async function createLearningModule(formData: unknown) {
    let adminUser;
    try {
        adminUser = await verifyAdmin();
    } catch (e: any) {
        return { success: false, error: e.message };
    }

    const result = createModuleSchema.safeParse(formData);
    if (!result.success) {
        return { success: false, error: 'Invalid module data.' };
    }
    
    const { title, description, pointsReward } = result.data;
    const partnerId = adminUser.uid; 

    try {
        await db.collection('learningModules').add({
            title,
            description: description || '',
            pointsReward,
            partnerId, // In a multi-tenant app, you'd scope modules to partners
            completedBy: [],
        });
        return { success: true };
    } catch(error: any) {
        console.error("Error creating learning module: ", error);
        return { success: false, error: "Failed to create module in database."}
    }
}

    