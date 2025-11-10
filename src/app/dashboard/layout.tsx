'use client';

import { FirebaseClientProvider, useUser } from '@/firebase';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';


function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user: authUser, loading: authLoading } = useUser();
  const router = useRouter();
  
  useEffect(() => {
    if (!authLoading && !authUser) {
      router.replace('/login');
    }
  }, [authUser, authLoading, router]);


  if (authLoading) {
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

  // The children will be either the student or admin layout based on the router redirect from /dashboard page.
  return <>{children}</>;
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </FirebaseClientProvider>
  );
}
