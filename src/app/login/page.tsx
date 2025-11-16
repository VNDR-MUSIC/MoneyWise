
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FirebaseClientProvider, useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from 'firebase/auth';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createUserWithRole } from '@/lib/auth-actions';

function GoogleIcon() {
    return (
        <Image src="https://www.svgrepo.com/show/475656/google-color.svg" loading="lazy" alt="google logo" width={20} height={20} />
    )
}

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
  role: z.enum(['student', 'parent', 'teacher']).optional(),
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
      role: 'student',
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
    if (isSignUp && !values.role) {
        setError('Please select your primary role.');
        return;
    }

    setLoading(true);
    setError(null);
    try {
        if (isSignUp) {
            await createUserWithRole({
                email: values.email,
                password: values.password,
                role: values.role as 'student' | 'parent' | 'teacher',
            });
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
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">
                {isSignUp ? 'Create an Account' : 'Sign In'}
            </h1>
            <p className="text-balance text-muted-foreground">
              {isSignUp ? 'Enter your details to get started with MoneyWise.' : 'Welcome back! Sign in to access your dashboard.'}
            </p>
          </div>
           {error && (
                <div className="bg-destructive/10 text-destructive p-3 rounded-md text-sm text-center">
                    {error}
                </div>
            )}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleEmailAuth)} className="grid gap-4">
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
                     <div className="flex items-center">
                      <FormLabel>Password</FormLabel>
                      {!isSignUp && (
                      <Link
                        href="#"
                        className="ml-auto inline-block text-sm underline"
                      >
                        Forgot your password?
                      </Link>
                      )}
                    </div>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {isSignUp && (
                <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Primary Role</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select your primary role" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="student">Student</SelectItem>
                                    <SelectItem value="parent">Parent</SelectItem>
                                    <SelectItem value="teacher">Teacher</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
              )}
              <Button type="submit" disabled={loading} className="w-full">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSignUp ? 'Create Account' : 'Sign In'}
              </Button>
              <Button onClick={handleGoogleSignIn} disabled={loading} variant="outline" className="w-full">
                {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <GoogleIcon />}
                Sign in with Google
             </Button>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
             {isSignUp ? (
                <>
                  Already have an account?{" "}
                  <button onClick={() => setIsSignUp(false)} className="underline">
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  Don't have an end-user account?{" "}
                  <button onClick={() => setIsSignUp(true)} className="underline">
                    Sign up
                  </button>
                </>
              )}
          </div>
           <div className="mt-2 text-center text-sm">
             Looking to become a partner?{" "}
            <Link href="/apply" className="underline">
              Apply Here
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        {loginBgImage && (
            <Image
            src={loginBgImage.imageUrl}
            alt={loginBgImage.description}
            data-ai-hint={loginBgImage.imageHint}
            fill
            className="object-cover dark:brightness-[0.4]"
            />
        )}
      </div>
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
