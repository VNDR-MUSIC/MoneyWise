'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useUser } from '@/firebase';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Rocket, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { VsdLogo } from '@/components/vsd-logo';
import { LineChart } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useState } from 'react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Please enter your name.' }).optional(),
  email: z.string().email({ message: 'Please enter a valid email.' }).optional(),
  interest: z
    .string()
    .min(10, { message: 'Please tell us a bit more about your interest.' })
    .max(1000),
});

function FoundingMembersForm() {
  const { toast } = useToast();
  const { user, loading } = useUser();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      interest: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // In a real app, this would submit to a server action
    console.log({
        ...values,
        isExistingUser: !!user,
        userId: user?.uid,
    });

    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
        title: 'Thank You!',
        description: "Your interest has been recorded. We'll be in touch with more details soon."
    });
    setSubmitted(true);
  };
  
  if (submitted) {
    return (
         <Alert className="border-primary bg-primary/5">
            <Rocket className="h-4 w-4" />
            <AlertTitle>You're on the list!</AlertTitle>
            <AlertDescription>
                Thank you for your interest in becoming a Founding Member. Keep an eye on your inbox for future announcements.
            </AlertDescription>
        </Alert>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {!user && !loading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="jane.doe@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        )}
        <FormField
          control={form.control}
          name="interest"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                {user
                  ? 'Why do you want to be a beta tester?'
                  : 'What excites you most about this feature?'}
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder={
                    user
                      ? "I'd love to help test the new stock market features, especially..."
                      : 'I am most interested in learning about how companies go public and how stock prices change...'
                  }
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          {user ? 'Join the Beta Program' : 'Join the Waitlist'}
        </Button>
      </form>
    </Form>
  );
}

export default function FoundingMembersPage() {
    const { user, loading } = useUser();

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary/30 py-20 md:py-32">
        <div className="container relative z-10 grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
              <Rocket className="h-5 w-5" />
              <span>Become a Founding Member</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              Shape the Future of Financial Education.
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              We're building the VSD-Exchange (VSD-X)—a groundbreaking stock
              market simulation. Be the first to experience it, provide
              feedback, and help us build the most powerful financial learning
              tool in the world.
            </p>
          </div>
          <div className="relative flex h-80 items-center justify-center lg:h-96">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl"></div>
             <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-primary/20 p-8 shadow-2xl">
                <LineChart className="h-32 w-32 text-primary opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <Card>
              <CardHeader className="text-center">
                 <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Sparkles className="h-8 w-8" />
                </div>
                <CardTitle className="text-3xl">
                  {loading ? 'Loading...' : user ? 'Join the Beta Program' : 'Join the Waitlist'}
                </CardTitle>
                <CardDescription className="text-lg">
                  {loading ? (
                    <div className="h-6 w-3/4 mx-auto bg-muted animate-pulse rounded-md"></div>
                  ) : user ? (
                    "As a valued user, you get first dibs. Tell us why you're interested and help shape the VSD-X."
                  ) : (
                    "Sign up to get early access, exclusive updates, and a chance to become a Founding Member."
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? <div className="h-48 w-full bg-muted animate-pulse rounded-md"></div> : <FoundingMembersForm />}
              </TCardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
