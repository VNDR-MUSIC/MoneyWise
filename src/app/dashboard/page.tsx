'use client';
import { useEffect } from 'react';
import { useUser, useDoc, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { doc } from 'firebase/firestore';
import type { User } from '@/lib/types';


// This is a loading/redirect hub for the dashboard.
// It will check the user's role and redirect them to the appropriate dashboard.
export default function DashboardRedirectPage() {
  const { user: authUser, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = authUser ? doc(firestore!, 'users', authUser.uid) : null;
  const { data: userProfile, loading: profileLoading } = useDoc<User>(userDocRef);

  useEffect(() => {
    // Wait until both auth and profile loading are complete
    if (authLoading || profileLoading) {
      return;
    }

    // If there's no authenticated user at all, send to login
    if (!authUser) {
      router.replace('/login');
      return;
    }

    // If we have an authenticated user and their profile has loaded
    if (userProfile) {
        const isAdminOrPartner = userProfile.role === 'admin' || userProfile.role === 'superadmin' || userProfile.role === 'partner';
        if (isAdminOrPartner) {
            router.replace('/dashboard/admin');
        } else {
            router.replace('/dashboard/student');
        }
    } else if (!profileLoading && authUser && !userProfile) {
        // This case handles new sign-ups where the user record might not exist
        // at the exact moment of the first check. By not redirecting immediately,
        // we allow the useDoc hook to re-run when the document is created,
        // which then triggers the correct redirection in the block above.
        // A timeout could be added here as a fallback, but the hook-based
        // re-render should handle it.
        console.warn('Authenticated user profile not yet found, waiting for Firestore record...');
    }

  }, [authUser, userProfile, authLoading, profileLoading, router]);

  // Render a full-page loader while determining the destination
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
    </div>
  );
}
