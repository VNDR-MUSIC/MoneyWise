
'use client';

import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, GraduationCap, BookOpen, BarChartIcon, Trophy } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const educationData = [
    { name: 'Before MoneyWise', Engagement: 45, "Knowledge Retained": 30 },
    { name: 'After MoneyWise', Engagement: 85, "Knowledge Retained": 75 },
];

export default function EducationUseCasePage() {
    const heroImage = PlaceHolderImages.find(img => img.id === 'hero-3');
    const analyticsImage = PlaceHolderImages.find(img => img.id === 'feature-4');

    const keyFeatures = [
        {
            icon: <BookOpen className="h-8 w-8 text-primary" />,
            title: 'Interactive Learning Modules',
            description: 'Create and assign educational content with attached VSD rewards. Students earn as they learn, reinforcing financial concepts.',
            href: '/features/interactive-learning'
        },
        {
            icon: <BarChartIcon className="h-8 w-8 text-primary" />,
            title: 'Real-time Analytics',
            description: 'Track class-wide and individual student progress. Identify which students are excelling and which may need extra help.',
             href: '/features/real-time-analytics'
        },
        {
            icon: <Trophy className="h-8 w-8 text-primary" />,
            title: 'Customizable Rewards',
            description: 'Incentivize more than just learning modules. Reward students for good grades, positive behavior, or participation in school events.',
            href: '/features/customizable-rewards'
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
                            <GraduationCap className="h-5 w-5"/>
                            <span>For Educational Institutions</span>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
                            Gamify Financial Education. Inspire Your Students.
                        </h1>
                        <p className="max-w-xl text-lg text-muted-foreground">
                            MoneyWise transforms financial literacy from a theoretical subject into an engaging, hands-on experience. Create a virtual economy in your classroom or school and watch student engagement soar.
                        </p>
                        <Button size="lg" asChild>
                            <Link href="/apply">
                                Apply for your School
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
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">The Challenge: Abstract Concepts, Limited Engagement</h2>
                        <p className="text-muted-foreground md:text-lg">
                            Traditional financial literacy often struggles to capture students' attention. Concepts like budgeting, saving, and earning feel abstract and disconnected from their daily lives. How do you make these critical life skills tangible and exciting?
                        </p>
                    </div>
                    <Card className="bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800">
                        <CardHeader>
                            <Trophy className="h-10 w-10 text-blue-600 mb-2" />
                            <CardTitle className="text-2xl text-blue-800 dark:text-blue-300">The Solution: A Risk-Free Sandbox Economy</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-blue-700 dark:text-blue-400">
                                MoneyWise provides a closed-loop virtual economy where students can earn, spend, and save VSD tokens. By linking tokens to academic achievements, classroom chores, and good behavior, students learn the direct relationship between effort and reward in a safe, controlled environment.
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
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">A Powerful Toolkit for the Modern Educator</h2>
                        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
                            MoneyWise is designed with teachers in mind, providing simple tools to create profound learning experiences.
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
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                        {analyticsImage && <Image src={analyticsImage.imageUrl} alt="Data Analytics" fill className="object-cover" data-ai-hint={analyticsImage.imageHint} />}
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Drive Measurable Outcomes</h2>
                        <p className="mt-4 text-muted-foreground md:text-lg">
                            Go beyond anecdotal evidence. The admin dashboard provides real-time data on student engagement and learning, demonstrating the clear ROI of your financial literacy program.
                        </p>
                        <Card className="mt-6">
                            <CardHeader>
                                <CardTitle>Student Engagement & Learning</CardTitle>
                                <CardDescription>See the impact of gamified learning on student participation and knowledge retention.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <RechartsBarChart data={educationData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis unit="%" />
                                    <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                                    <Legend />
                                    <Bar dataKey="Engagement" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="Knowledge Retained" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                                    </RechartsBarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-secondary/30 border-t">
            <div className="container text-center">
                <h2 className="text-3xl font-bold tracking-tighter">Ready to Bring Financial Literacy to Life?</h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                    Apply today to become a MoneyWise partner and get access to a full suite of tools to empower your students.
                </p>
                <div className="mt-8">
                    <Button size="lg" asChild>
                    <Link href="/apply">
                        Apply for your School <ArrowRight className="ml-2" />
                    </Link>
                    </Button>
                </div>
            </div>
        </section>
    </div>
  );
}
