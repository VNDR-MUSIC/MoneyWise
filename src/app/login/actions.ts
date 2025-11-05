'use server';

import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  Auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { z } from 'zod';

const emailLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function signInWithGoogle(auth: Auth) {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('Google Sign-In Error:', error);
    return { success: false, error: error.message };
  }
}

export async function signInWithEmail(auth: Auth, formData: unknown) {
  const result = emailLoginSchema.safeParse(formData);
  if (!result.success) {
    return { success: false, error: "Invalid email or password." };
  }
  const { email, password } = result.data;
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function signUpWithEmail(auth: Auth, formData: unknown) {
    const result = emailLoginSchema.safeParse(formData);
    if (!result.success) {
        return { success: false, error: "Invalid email or password format." };
    }
    const { email, password } = result.data;
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        // You can add logic here to create a user profile document in Firestore
        return { success: true, user: userCredential.user };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
