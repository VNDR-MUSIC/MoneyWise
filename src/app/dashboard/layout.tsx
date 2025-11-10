'use client';

import { FirebaseClientProvider, useUser, useDoc, useFirestore } from '@/firebase';
import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import type { User } from '@/lib/types';
import { doc } from 'firebase/firestore';


function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user: authUser, loading: authLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const firestore = useFirestore();
  
  const userDocRef = authUser ? doc(firestore!, 'users', authUser.uid) : null;
  const { data: userProfile, loading: profileLoading } = useDoc<User>(userDocRef);
  
  const loading = authLoading || profileLoading;

  useEffect(() => {
    if (loading) {
      return;
    }

    if (!authUser) {
      router.replace('/login');
      return;
    }

    // Only redirect if we have a user profile to check the role
    if (userProfile) {
      const userRole = userProfile.role;
      const isAdmin = userRole === 'admin' || userRole === 'superadmin';

      if (isAdmin && !pathname.startsWith('/dashboard/admin')) {
        router.replace('/dashboard/admin');
      } else if (!isAdmin && !pathname.startsWith('/dashboard/student')) {
        router.replace('/dashboard/student');
      }
    }
    // If there is no userProfile yet, we wait. The loading flag handles the loading screen.
    // This prevents redirects before the role is known.

  }, [authUser, userProfile, loading, router, pathname]);


  if (loading || (authUser && !userProfile)) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // If there's no authenticated user, we shouldn't render children to avoid flashes of content.
  // The useEffect above will handle the redirect to /login.
  if (!authUser) {
    return null;
  }

  // The children will be either the student or admin layout based on the router redirect.
  return <>{children}</>;
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </FirebaseClientProvider>
  );
}
