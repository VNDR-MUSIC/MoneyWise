'use client';

import { initializeFirebase, FirebaseProvider } from '@/firebase';

let firebaseApp: any = null;
let firestore: any = null;
let auth: any = null;

if (typeof window !== 'undefined' && !firebaseApp) {
  const services = initializeFirebase();
  firebaseApp = services.firebaseApp;
  firestore = services.firestore;
  auth = services.auth;
}

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      firestore={firestore}
      auth={auth}
    >
      {children}
    </FirebaseProvider>
  );
}
