'use client';

import { FirebaseClientProvider, useUser, useDoc, useFirestore } from '@/firebase';
import { useEffect, useMemo } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import type { User } from '@/lib/types';
import { doc } from 'firebase/firestore';


function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user: authUser, loading: authLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const firestore = useFirestore();
  
  const userDocRef = useMemo(() => {
      if (!firestore || !authUser) return null;
      return doc(firestore, 'users', authUser.uid);
  }, [firestore, authUser]);

  const { data: userProfile, loading: profileLoading } = useDoc<User>(userDocRef);
  
  const loading = authLoading || profileLoading;

  useEffect(() => {
    if (loading) return;

    if (!authUser) {
      router.push('/login');
      return;
    }

    // If we have a user but no firestore profile, something is wrong. 
    // Maybe they signed up but the profile doc wasn't created.
    // For now, we'll wait. A real app might redirect to a profile creation page.
    if (!userProfile) return;

    const userRole = userProfile.role;
    const isAdmin = userRole === 'admin' || userRole === 'superadmin';

    if (isAdmin) {
      if (!pathname.startsWith('/dashboard/admin')) {
        router.replace('/dashboard/admin');
      }
    } else {
       if (!pathname.startsWith('/dashboard/student')) {
        router.replace('/dashboard/student');
      }
    }

  }, [authUser, userProfile, loading, router, pathname]);


  if (loading || !userProfile) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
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
