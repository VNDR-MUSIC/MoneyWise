
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FirebaseClientProvider, useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function GoogleIcon() {
    return (
        <Image src="https://www.svgrepo.com/show/475656/google-color.svg" loading="lazy" alt="google logo" width={20} height={20} />
    )
}

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

function LoginPageContent() {
  const auth = useAuth();
  const { user, loading: userLoading } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loginBgImage = PlaceHolderImages.find(img => img.id === 'login-bg');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });


  useEffect(() => {
    if (!userLoading && user) {
      router.push('/dashboard');
    }
  }, [user, userLoading, router]);

  const handleGoogleSignIn = async () => {
    if (!auth) {
        setError('Firebase Auth is not initialized.');
        return;
    }
    setLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
        await signInWithPopup(auth, provider);
    } catch (error: any) {
        setError(error.message);
    } finally {
        setLoading(false);
    }
  };

  const handleEmailAuth = async (values: z.infer<typeof formSchema>) => {
    if (!auth) {
        setError('Firebase Auth is not initialized.');
        return;
    }
    setLoading(true);
    setError(null);
    try {
        if (isSignUp) {
            await createUserWithEmailAndPassword(auth, values.email, values.password);
        } else {
            await signInWithEmailAndPassword(auth, values.email, values.password);
        }
    } catch (error: any) {
        setError(error.message);
    } finally {
        setLoading(false);
    }
  };
  
  if (userLoading || (!userLoading && user)) {
      return (
          <div className="flex min-h-screen items-center justify-center bg-secondary">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
      )
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-secondary p-4">
      {loginBgImage && (
        <Image 
          src={loginBgImage.imageUrl}
          alt={loginBgImage.description}
          fill
          className="object-cover"
          data-ai-hint={loginBgImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <Card className="w-full max-w-md shadow-2xl z-10 bg-background/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-extrabold tracking-tight">
            {isSignUp ? 'Create an Account' : 'Sign In to MoneyWise'}
          </CardTitle>
          <CardDescription className="mt-2 text-lg">
            {isSignUp ? 'Enter your details to get started.' : 'Welcome back! Please sign in to access your dashboard.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
            {error && (
                <div className="bg-destructive/10 text-destructive p-3 rounded-md text-sm">
                    <strong>Error:</strong> {error}
                </div>
            )}
             <Form {...form}>
                <form onSubmit={form.handleSubmit(handleEmailAuth)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="name@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={loading} className="w-full">
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isSignUp ? 'Sign Up' : 'Sign In'}
                  </Button>
                </form>
            </Form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
            </div>

          <Button onClick={handleGoogleSignIn} disabled={loading} variant="outline" className="w-full">
            {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <GoogleIcon />}
            {loading ? 'Signing in...' : 'Sign in with Google'}
          </Button>

            <div className="mt-4 text-center text-sm">
              {isSignUp ? (
                <>
                  Already have an account?{' '}
                  <button onClick={() => setIsSignUp(false)} className="underline">
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  Don't have an account?{' '}
                  <button onClick={() => setIsSignUp(true)} className="underline">
                    Sign up
                  </button>
                </>
              )}
            </div>

          <p className="px-8 text-center text-sm text-muted-foreground">
            By signing in, you agree to our{' '}
            <Link href="/terms" className="underline underline-offset-4 hover:text-primary">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-primary">
              Privacy Policy
            </Link>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
    return (
        <FirebaseClientProvider>
            <LoginPageContent />
        </FirebaseClientProvider>
    )
}
