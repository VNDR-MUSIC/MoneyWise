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

type CreateUserWithRoleParams = {
  email: string;
  password: string;
  role: 'student' | 'parent' | 'teacher';
};

export async function createUserWithRole({ email, password, role }: CreateUserWithRoleParams) {
  try {
    // 1. Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: email.split('@')[0], // Default display name
    });
    
    const isPartnerRole = role === 'parent' || role === 'teacher';

    // 2. Set custom claim for role-based access
    // Parents and Teachers are also 'partners' in this model
    const userRole = isPartnerRole ? 'partner' : 'student';
    await auth.setCustomUserClaims(userRecord.uid, { role: userRole });

    // 3. Create user document in Firestore
    const userData: any = {
      uid: userRecord.uid,
      email,
      role: userRole,
      balances: {
          spending: 0, // Start with a zero balance
          savings: 0,
          investments: 0,
      },
      status: 'active',
      onboardingCompleted: false, // Flag for showing the onboarding modal
      createdAt: new Date().toISOString(),
    };
    
    // If the user is a parent or teacher, they become a partner of their own "group"
    if (isPartnerRole) {
        userData.partnerId = userRecord.uid;
    }

    await db.collection('users').doc(userRecord.uid).set(userData);
    
    // If they are a partner, create a corresponding partner document
    if (isPartnerRole) {
        await db.collection('partners').doc(userRecord.uid).set({
            uid: userRecord.uid,
            users: [],
            centralBankBalance: 10000, // Default starting VSD for their economy
            featureFlags: {
                topUpCards: true,
                choreQrCodes: true,
                p2pQrTransfer: true,
            }
        });
    }


    return { success: true, userId: userRecord.uid };
  } catch (error: any) {
    console.error('Error creating user with role:', error);
    // This will be caught by the client-side try/catch block
    throw new Error(error.message || 'An unknown error occurred during signup.');
  }
}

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


export async function markOnboardingComplete() {
    const userToken = await getAuthenticatedUser();
    if (!userToken) {
        throw new Error("Authentication required.");
    }
    try {
        const userRef = db.collection('users').doc(userToken.uid);
        await userRef.update({ onboardingCompleted: true });
        return { success: true };
    } catch(error) {
        console.error("Failed to mark onboarding as complete: ", error);
        throw new Error("Could not update onboarding status.");
    }
}
