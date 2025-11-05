'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';

function GoogleIcon() {
    return (
        <Image src="https://www.svgrepo.com/show/475656/google-color.svg" loading="lazy" alt="google logo" width={20} height={20} />
    )
}

export default function LoginPage() {
  const auth = useAuth();
  const { user, loading: userLoading } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    if (!userLoading && user) {
      router.push('/dashboard');
    }
  }, [user, userLoading, router]);

  const handleSignIn = async () => {
    if (!auth) {
        setError('Firebase Auth is not initialized.');
        return;
    }
    setLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
        await signInWithPopup(auth, provider);
        // The user state change will be caught by the useEffect above
        // and redirect to the dashboard.
    } catch (error: any) {
        setError(error.message);
        setLoading(false);
    }
  };
  
  if (userLoading || user) {
      return (
          <div className="flex min-h-screen items-center justify-center bg-secondary">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
      )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-extrabold tracking-tight">
            Sign In to MoneyWise
          </CardTitle>
          <CardDescription className="mt-2 text-lg">
            Welcome back! Please sign in to access your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
            {error && (
                <div className="bg-destructive/10 text-destructive p-3 rounded-md text-sm">
                    <strong>Error:</strong> {error}
                </div>
            )}
          <Button onClick={handleSignIn} disabled={loading} size="lg" className="w-full">
            {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <GoogleIcon />}
            {loading ? 'Signing in...' : 'Sign in with Google'}
          </Button>
          <p className="px-8 text-center text-sm text-muted-foreground">
            By signing in, you agree to our{' '}
            <a href="#" className="underline underline-offset-4 hover:text-primary">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="underline underline-offset-4 hover:text-primary">
              Privacy Policy
            </a>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
