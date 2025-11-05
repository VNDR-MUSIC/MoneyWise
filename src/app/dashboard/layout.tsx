'use client';

import { FirebaseClientProvider, useUser } from '@/firebase';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import type { User } from '@/lib/types';


function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (loading) return; // Wait for user status to be determined

    if (!user) {
      router.push('/login');
      return;
    }

    // This is where we can check for user profile data from Firestore
    // For now, we'll use a placeholder role determination.
    const userRole = (user as any).role || (user.uid === 'Qo5XDQqvLegs7MrkLd0NOvsJokr2' ? 'admin' : 'student');

    if (userRole === 'admin') {
      // If user is admin and not already in the admin section, redirect.
      if (!window.location.pathname.startsWith('/dashboard/admin')) {
        router.replace('/dashboard/admin');
      }
    } else {
       // If user is student and not already in the student section, redirect.
       if (!window.location.pathname.startsWith('/dashboard/student')) {
        router.replace('/dashboard/student');
      }
    }

  }, [user, loading, router]);


  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // The children will be either the student or admin layout
  return <>{children}</>;
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </FirebaseClientProvider>
  );
}
