import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ApplyForm } from '@/components/apply-form';
import { AreaChart, DollarSign, Rocket, ShieldCheck, Users, Puzzle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';


const benefits = [
    {
      icon: <Puzzle className="h-10 w-10 text-primary" />,
      title: 'A Turnkey Solution',
      description: 'Launch a sophisticated financial literacy or rewards program in days, not months. We provide the platform, tools, and support you need to get started quickly.',
    },
    {
      icon: <ShieldCheck className="h-10 w-10 text-primary" />,
      title: 'Full Control & Security',
      description: 'Your sub-admin dashboard gives you complete oversight of your private group. Manage users, issue tokens, and monitor activity in a secure, isolated environment.',
    },
    {
      icon: <AreaChart className="h-10 w-10 text-primary" />,
      title: 'Powerful Analytics',
      description: 'Gain valuable insights into user engagement, economic activity, and learning progress. Our dashboards help you measure success and refine your program.',
    },
    {
      icon: <Rocket className="h-10 w-10 text-primary" />,
      title: 'Dedicated Support',
      description: 'From onboarding to ongoing operations, our team is here to help you succeed. We offer technical support and strategic guidance to maximize your impact.',
    },
  ];

export default function ApplyPage() {
  return (
    <div className="bg-background">
        {/* Hero Section */}
        <section className="py-20 md:py-32 text-center bg-secondary/30">
            <div className="container">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
                    Become a MoneyWise Partner
                </h1>
                <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                    Join a growing network of schools, businesses, and families using their own private economies to teach, engage, and empower their communities.
                </p>
                 <Button size="lg" asChild className="mt-8">
                  <Link href="#apply-form">
                    Start Your Application
                  </Link>
                </Button>
            </div>
        </section>

        {/* Why Partner Section */}
        <section className="py-20 md:py-24">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Why Partner with MoneyWise?</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
                        We provide the most flexible and powerful platform for creating closed-loop token economies.
                    </p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-4">
                            <div className="mb-4">{benefit.icon}</div>
                            <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                            <p className="text-muted-foreground">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-24 bg-secondary/30">
            <div className="container mx-auto text-center">
                 <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                    A Simple Path to Launch
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
                    Launch your private financial ecosystem in three simple steps.
                </p>
                <div className="relative mt-16 grid gap-8 md:grid-cols-3">
                    <div className="absolute left-0 right-0 top-1/2 hidden -translate-y-1/2 md:block">
                        <svg className="w-full h-1" preserveAspectRatio="none" viewBox="0 0 100 1">
                            <path d="M 0,0.5 L 100,0.5" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="8, 8"/>
                        </svg>
                    </div>
                    <div className="relative flex flex-col items-center gap-4 p-6">
                        <div className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-3xl mb-4 border-8 border-secondary/30">1</div>
                        <h3 className="text-xl font-bold">Apply & Consult</h3>
                        <p className="text-muted-foreground">Submit your application below. Our team will connect with you to understand your goals and finalize a plan.</p>
                    </div>
                     <div className="relative flex flex-col items-center gap-4 p-6">
                        <div className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-3xl mb-4 border-8 border-secondary/30">2</div>
                        <h3 className="text-xl font-bold">Onboard & Customize</h3>
                        <p className="text-muted-foreground">We'll set up your sub-admin dashboard, provide your initial VSD token budget, and help you customize your program.</p>
                    </div>
                     <div className="relative flex flex-col items-center gap-4 p-6">
                        <div className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-3xl mb-4 border-8 border-secondary/30">3</div>
                        <h3 className="text-xl font-bold">Launch & Empower</h3>
                        <p className="text-muted-foreground">Onboard your users and begin leveraging the MoneyWise platform to achieve your engagement and educational goals.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Application Form Section */}
        <section id="apply-form" className="py-20 md:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl">
                <Card>
                    <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-extrabold tracking-tight">
                        Partner Application
                    </CardTitle>
                    <CardDescription className="mt-2 text-lg">
                        Fill out the application below to begin the process.
                        We'll review your application and contact you to discuss your use case, pricing, and next steps.
                    </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <ApplyForm />
                    </CardContent>
                </Card>
                </div>
            </div>
        </section>
    </div>
  );
}
