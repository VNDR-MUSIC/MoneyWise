

'use client';

import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Briefcase, Trophy, TrendingUp, HandCoins, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const trainingData = [
    { name: 'Q1', "Completion Rate": 62 },
    { name: 'Q2', "Completion Rate": 78 },
    { name: 'Q3', "Completion Rate": 91 },
];

export default function CorporateUseCasePage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'hero-7');
    const analyticsImage = PlaceHolderImages.find(img => img.id === 'feature-4');

    const keyFeatures = [
        {
            icon: <HandCoins className="h-8 w-8 text-primary" />,
            title: 'Customizable Reward Engine',
            description: 'Incentivize any KPI, from completing safety training to hitting sales targets. You define what success looks like, and the platform automates the reward.',
            href: '/features/customizable-rewards',
        },
        {
            icon: <ShieldCheck className="h-8 w-8 text-primary" />,
            title: 'Sub-Admin Dashboards',
            description: 'Delegate management to department heads or team leads. Each sub-admin can manage their own team\'s users, rewards, and approvals within their own budget.',
             href: '/features/sub-admin-dashboards',
        },
        {
            icon: <TrendingUp className="h-8 w-8 text-primary" />,
            title: 'Real-time Analytics',
            description: 'Track employee engagement, training completion rates, and the overall impact of your incentive program with intuitive, data-rich dashboards.',
            href: '/features/real-time-analytics',
        },
    ];

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32">
            <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
                        <Briefcase className="h-5 w-5"/>
                        <span>For Corporate & Business</span>
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
                        Incentivize Excellence. Drive Results.
                    </h1>
                    <p className="max-w-xl text-lg text-muted-foreground">
                        Move beyond traditional bonuses. MoneyWise provides a powerful, flexible platform to boost employee engagement, accelerate training, and build a culture of achievement through a customizable rewards economy.
                    </p>
                    <Button size="lg" asChild>
                        <Link href="/apply">
                            Request a Demo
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
        </section>

        {/* The Challenge & Solution */}
         <section className="py-20 md:py-24">
            <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-16 items-center">
                <div className="space-y-4">
                     <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">The Challenge: Disengaged Employees, Incomplete Training</h2>
                     <p className="text-muted-foreground md:text-lg">
                        Annual bonuses and gift cards often fail to motivate day-to-day performance. Mandatory training is seen as a chore, leading to low completion rates and poor knowledge retention. How do you create a system that consistently rewards effort and encourages continuous development?
                    </p>
                </div>
                <Card className="bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800">
                    <CardHeader>
                        <Trophy className="h-10 w-10 text-green-600 mb-2" />
                        <CardTitle className="text-2xl text-green-800 dark:text-green-300">The Solution: A Private Rewards Economy</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-green-700 dark:text-green-400">
                           MoneyWise allows you to create a dynamic internal economy where employees earn VSD tokens for actions that align with company goals. This gamified approach turns development into a rewarding experience, providing immediate positive reinforcement for achievements.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </section>

        {/* Key Features Section */}
        <section className="py-20 md:py-24 bg-secondary/30 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Your Toolkit for Corporate Success</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
                        MoneyWise provides everything you need to build and manage a world-class incentive program.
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
        </section>

        {/* Data/Chart Section */}
        <section className="py-20 md:py-24">
            <div className="mx-auto max-w-7xl grid items-center gap-8 md:grid-cols-2 md:gap-16">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                    {analyticsImage && <Image src={analyticsImage.imageUrl} alt="Data Analytics" fill className="object-cover" data-ai-hint="data analytics" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                </div>
                <div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Measure the Impact on Your Bottom Line</h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        With real-time analytics, you can move beyond anecdotal feedback and quantify the success of your training and engagement initiatives.
                    </p>
                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Training Completion Rate</CardTitle>
                            <CardDescription>Quarter-over-quarter improvement after implementing VSD rewards.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={250}>
                                <RechartsBarChart data={trainingData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis unit="%" />
                                <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                                <Legend />
                                <Bar dataKey="Completion Rate" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                </RechartsBarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-secondary/30 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 border-t">
            <div className="container text-center">
                <h2 className="text-3xl font-bold tracking-tighter">Ready to Build a More Motivated Workforce?</h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                    Let's discuss how MoneyWise can tailor a rewards program to meet your company's unique goals.
                </p>
                <div className="mt-8">
                    <Button size="lg" asChild>
                    <Link href="/apply">
                        Contact Corporate Sales <ArrowRight className="ml-2" />
                    </Link>
                    </Button>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
