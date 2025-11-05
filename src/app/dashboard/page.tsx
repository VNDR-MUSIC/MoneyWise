'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// This page now simply redirects to the student dashboard.
// This makes the routing structure more explicit.
export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard/student');
  }, [router]);

  // You can render a loading spinner here if needed
  return null;
}
