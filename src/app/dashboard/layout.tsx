'use client';

import { useUser, useDoc, useFirestore } from '@/firebase';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { OnboardingModal } from '@/components/onboarding-modal';
import type { User } from '@/lib/types';
import { doc } from 'firebase/firestore';


function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user: authUser, loading: authLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const userDocRef = authUser ? doc(firestore!, 'users', authUser.uid) : null;
  const { data: userProfile, loading: profileLoading } = useDoc<User>(userDocRef);

  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (!authLoading && !authUser) {
      router.replace('/login');
    }
    
    // Once everything is loaded, check if we should show the onboarding.
    if (!authLoading && !profileLoading && userProfile && !userProfile.onboardingCompleted) {
        setShowOnboarding(true);
    }

  }, [authUser, authLoading, profileLoading, userProfile, router]);


  if (authLoading || profileLoading) {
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
  return <>
    <OnboardingModal isOpen={showOnboarding} onOpenChange={setShowOnboarding} />
    {children}
  </>;
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
      <AppLayoutContent>{children}</AppLayoutContent>
  );
}
