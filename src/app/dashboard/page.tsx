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

  const loading = authLoading || profileLoading;

  useEffect(() => {
    if (loading) return;
    
    if (!authUser) {
      router.replace('/login');
      return;
    }

    if (userProfile) {
        const isAdminOrPartner = userProfile.role === 'admin' || userProfile.role === 'superadmin' || userProfile.role === 'partner';
        if (isAdminOrPartner) {
            router.replace('/dashboard/admin');
        } else {
            router.replace('/dashboard/student');
        }
    }
    
    // If no userProfile is found after loading, it's an edge case.
    // Maybe the user document wasn't created on signup.
    // For now, we'll send them to a default page, but a real app might send them to a profile setup page.
    else if (!loading && authUser && !userProfile) {
        console.warn('User is authenticated but no profile was found. Redirecting to student dashboard.');
        router.replace('/dashboard/student'); 
    }


  }, [authUser, userProfile, loading, router]);

  // Render a full-page loader while determining the destination
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
    </div>
  );
}
