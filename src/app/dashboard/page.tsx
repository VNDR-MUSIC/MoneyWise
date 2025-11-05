'use client';
import { useEffect } from 'react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

// This is a loading/redirect hub for the dashboard.
// It will check the user's role and redirect them to the appropriate dashboard.
export default function DashboardRedirectPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace('/login');
      return;
    }

    // Role-based redirect logic is now primarily in the dashboard layout,
    // but this serves as a fallback and initial entry point.
    const isAdmin = user.uid === 'Qo5XDQqvLegs7MrkLd0NOvsJokr2';
    if (isAdmin) {
      router.replace('/dashboard/admin');
    } else {
      router.replace('/dashboard/student');
    }
  }, [user, loading, router]);

  // Render a full-page loader while determining the destination
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
    </div>
  );
}
