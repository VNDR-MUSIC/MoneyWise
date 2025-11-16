
'use client';

import { Pie, PieChart, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Users, CheckCircle, PiggyBank, HandCoins } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const parentData = [
    { name: 'Allowance', value: 400 },
    { name: 'Chores', value: 300 },
    { name: 'Gifts', value: 200 },
    { name: 'Savings', value: 100 },
];
const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

export default function ParentsUseCasePage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'hero-5');

    const keyFeatures = [
        {
            icon: <HandCoins className="h-8 w-8 text-primary" />,
            title: 'Chore & Task Management',
            description: 'Create one-time or recurring chores with VSD rewards. Approve completions from your dashboard to instantly pay your child.',
            href: '/features/customizable-rewards',
        },
        {
            icon: <PiggyBank className="h-8 w-8 text-primary" />,
            title: 'Savings Goals',
            description: 'Help your child learn to save by setting up dedicated savings pots. They can watch their balance grow towards a goal, like a new toy or game.',
            href: '/features/private-economies',
        },
        {
            icon: <CheckCircle className="h-8 w-8 text-primary" />,
            title: 'Withdrawal Approvals',
            description: 'Your child can request to "cash out" their VSD. You approve or deny the request, giving you full control over real-world spending.',
            href: '/features/sub-admin-dashboards',
        },
    ];

  return (
    <div className="bg-background">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
                            <Users className="h-5 w-5"/>
                            <span>For Parents & Families</span>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
                            Modernize Allowance. Teach Financial Responsibility.
                        </h1>
                        <p className="max-w-xl text-lg text-muted-foreground">
                            Move beyond the piggy bank. MoneyWise gives you a simple, powerful way to manage chores, automate allowances, and teach your children about earning, saving, and spending in the digital age.
                        </p>
                        <Button size="lg" asChild>
                            <Link href="/login">
                                Get Started for Free
                            </Link>
                        </Button>
                    </div>
                    <div className="relative h-80 lg:h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                        {heroImage && (
                            <Image
                                src={heroImage.imageUrl}
                                alt={heroImage.description}
                                fill
                                className="object-cover"
                                data-ai-hint={heroImage.imageHint}
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                </div>
            </div>
        </section>

        {/* The Challenge & Solution */}
        <section className="py-20 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">The Challenge: Cash is Disappearing, Lessons Aren't Sticking</h2>
                        <p className="text-muted-foreground md:text-lg">
                            In an increasingly cashless world, teaching kids about money is harder than ever. Physical piggy banks don't translate to digital spending, and the connection between chores and rewards can feel abstract.
                        </p>
                    </div>
                    <Card className="bg-purple-50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800">
                        <CardHeader>
                            <PiggyBank className="h-10 w-10 text-purple-600 mb-2" />
                            <CardTitle className="text-2xl text-purple-800 dark:text-purple-300">The Solution: A Personal Family Economy</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-purple-700 dark:text-purple-400">
                            With MoneyWise, you become the "central bank" of your family. Issue VSD tokens for completed chores or as a weekly allowance. Your child gets a digital wallet to see their earnings in real-time, making the concept of money tangible and exciting.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        {/* Key Features Section */}
        <section className="py-20 md:py-24 bg-secondary/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Simple Tools for Super-Parents</h2>
                        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
                            MoneyWise is designed to be intuitive for parents and fun for kids.
                        </p>
                    </div>
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {keyFeatures.map((feature) => (
                        <Link key={feature.title} href={feature.href} className="block h-full">
                            <Card className="p-6 flex flex-col items-start text-left gap-4 h-full hover:shadow-lg transition-shadow">
                                <div className="flex-shrink-0">{feature.icon}</div>
                                <div>
                                    <h3 className="text-lg font-bold">{feature.title}</h3>
                                    <p className="text-muted-foreground mt-1">{feature.description}</p>
                                </div>
                            </Card>
                        </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Data/Chart Section */}
        <section className="py-20 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl grid items-center gap-8 md:grid-cols-2 md:gap-16">
                    <div className="md:order-last">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Gain Insight into Their Financial World</h2>
                        <p className="mt-4 text-muted-foreground md:text-lg">
                            Your parent dashboard gives you a clear view of your child's financial habits, helping you guide them toward better decisions.
                        </p>
                        <ul className="mt-6 space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                                <span>See exactly where their VSD is coming from—chores, allowance, or gifts.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                                <span>Understand their spending patterns and start conversations about budgeting.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                                <span>Encourage saving by tracking progress towards their goals together.</span>
                            </li>
                        </ul>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Sample Child's VSD Allocation</CardTitle>
                            <CardDescription>Understand how your child earns and uses their tokens.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie data={parentData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                        {parentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-secondary/30 border-t">
            <div className="container text-center">
                <h2 className="text-3xl font-bold tracking-tighter">Ready to Raise a Money-Smart Kid?</h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                    Sign up for free and start your family's financial literacy journey today.
                </p>
                <div className="mt-8">
                    <Button size="lg" asChild>
                    <Link href="/login">
                        Get Started for Free <ArrowRight className="ml-2" />
                    </Link>
                    </Button>
                </div>
            </div>
        </section>
    </div>
  );
}
