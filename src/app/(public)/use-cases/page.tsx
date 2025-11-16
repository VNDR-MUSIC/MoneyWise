

'use client';

import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { GraduationCap, Users, Briefcase, CheckCircle, Landmark, ShieldCheck, BookOpen, BarChart as BarChartIcon, Bot, HandCoins, QrCode } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { PlatformFeature } from '@/lib/types';
import { PhysicalCardMockup } from '@/components/physical-card-mockup';


const educationData = [
    { name: 'Before MoneyWise', Engagement: 45, "Knowledge Retained": 30 },
    { name: 'After MoneyWise', Engagement: 85, "Knowledge Retained": 75 },
];

const parentData = [
    { name: 'Allowance', value: 400 },
    { name: 'Chores', value: 300 },
    { name: 'Gifts', value: 200 },
    { name: 'Savings', value: 100 },
];
const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

const platformFeatures: Omit<PlatformFeature, 'link'>[] = [
    {
      icon: <Landmark className="h-10 w-10 text-primary" />,
      title: 'Private Token Economies',
      description: 'Create and manage your own virtual currency for your school, family, or company.',
      imageId: 'feature-1',
      href: '/features/private-economies'
    },
    {
        icon: <ShieldCheck className="h-10 w-10 text-primary" />,
        title: 'Sub-Admin Dashboards',
        description: 'Partners get a dedicated dashboard to manage users, distribute tokens, and oversee all activity.',
        imageId: 'feature-2',
        href: '/features/sub-admin-dashboards'
    },
    {
      icon: <BookOpen className="h-10 w-10 text-primary" />,
      title: 'Interactive Learning',
      description: 'Engaging lessons on budgeting, saving, and investing that can be tied to token rewards.',
      imageId: 'feature-3',
      href: '/features/interactive-learning'
    },
    {
      icon: <BarChartIcon className="h-10 w-10 text-primary" />,
      title: 'Real-time Analytics',
      description: 'Dashboards to track progress, spending habits, and learning milestones.',
      imageId: 'feature-4',
      href: '/features/real-time-analytics'
    },
    {
      icon: <Bot className="h-10 w-10 text-primary" />,
      title: 'AI-Powered Advisor',
      description: 'Personalized tips and goals to improve financial habits, based on user activity.',
      imageId: 'feature-5',
      href: '/features/ai-powered-advisor'
    },
    {
        icon: <HandCoins className="h-10 w-10 text-primary" />,
        title: 'Customizable Rewards',
        description: 'Define your own system for rewards, chores, and payroll to simulate a real economy.',
        imageId: 'feature-6',
        href: '/features/customizable-rewards'
    },
  ];

export default function UseCasesPage() {

  const educationImage = PlaceHolderImages.find(img => img.id === 'hero-3');
  const parentImage = PlaceHolderImages.find(img => img.id === 'hero-5');
  const corporateImage = PlaceHolderImages.find(img => img.id === 'hero-7');
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-4');


  return (
    <>
        {/* Hero */}
        <section className="relative py-20 text-center bg-secondary h-[50vh] flex items-center justify-center">
            {heroImage && <Image src={heroImage.imageUrl} alt={heroImage.description} fill className="object-cover" data-ai-hint={heroImage.imageHint} />}
            <div className="absolute inset-0 bg-black/60" />
             <div className="container relative z-10">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl text-primary-foreground">A Platform for Every Goal</h1>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                    Discover how MoneyWise can be tailored to fit the unique needs of your school, family, or company.
                </p>
            </div>
        </section>
        
        {/* Features at a Glance */}
        <section className="py-20 md:py-24">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">A Complete Toolkit for Success</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
                        MoneyWise provides everything you need to create, manage, and scale your own financial ecosystem.
                    </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {platformFeatures.map((feature) => {
                    const featureImage = PlaceHolderImages.find(img => img.id === feature.imageId);
                    return (
                        <Link href={feature.href || '#'} key={feature.title} className="block">
                            <Card className="relative overflow-hidden group flex flex-col text-center items-center p-6 h-full hover:bg-card/70 hover:shadow-lg transition-all">
                                {featureImage && <Image src={featureImage.imageUrl} alt={feature.title} fill className="object-cover opacity-10 group-hover:opacity-20 transition-opacity" data-ai-hint={featureImage.imageHint} />}
                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="mb-4">{feature.icon}</div>
                                    <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                                    <CardDescription>{feature.description}</CardDescription>
                                </div>
                            </Card>
                        </Link>
                    );
                })}
                <Link href={'/features/physical-cards'} className="block">
                     <Card className="relative overflow-hidden group flex flex-col text-center items-center justify-center p-6 h-full hover:bg-card/70 hover:shadow-lg transition-all">
                         {PlaceHolderImages.find(img => img.id === 'feature-7') && <Image src={PlaceHolderImages.find(img => img.id === 'feature-7')?.imageUrl || ''} alt="Physical Cards" fill className="object-cover opacity-10 group-hover:opacity-20 transition-opacity" data-ai-hint="qr code" />}
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="mb-4"><QrCode className="h-10 w-10 text-primary" /></div>
                            <CardTitle className="text-xl mb-2">Physical Cards & QR</CardTitle>
                            <CardDescription className="mb-4">Bridge the digital and physical worlds.</CardDescription>
                            <PhysicalCardMockup className="!w-48 !max-w-none" />
                        </div>
                    </Card>
                </Link>
                </div>
            </div>
        </section>


        {/* For Educational Institutions */}
        <section id="education" className="py-20 md:py-24 bg-secondary">
            <div className="container grid items-center gap-8 px-4 md:grid-cols-2 md:gap-16">
                <div>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-primary">
                        <GraduationCap className="h-5 w-5"/>
                        <span className="font-semibold">For Educational Institutions</span>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Gamify Financial Education</h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        Transform your classroom with a hands-on approach to financial literacy. MoneyWise allows you to create a virtual economy where students earn tokens for academic achievements, good behavior, or completing learning modules. They learn to budget, save, and spend in a safe, engaging environment.
                    </p>
                    <ul className="mt-6 space-y-4">
                        <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Boost student engagement with a rewards-based system.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Track individual and class-wide progress with a powerful admin dashboard.</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Customize learning modules and rewards to fit your curriculum.</span>
                        </li>
                    </ul>
                     <Button size="lg" asChild className="mt-8">
                        <Link href="/apply">Apply for your School</Link>
                    </Button>
                </div>
                <div className="grid gap-4">
                    <Card className="relative overflow-hidden">
                         <CardHeader className="relative z-10">
                            <CardTitle>Student Engagement & Learning</CardTitle>
                            <CardDescription>See the impact of gamified learning on student participation and knowledge retention.</CardDescription>
                        </CardHeader>
                        <CardContent className="relative z-10">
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
                        {educationImage && <Image src={educationImage.imageUrl} alt={educationImage.description} fill className="object-cover z-0 opacity-10" data-ai-hint={educationImage.imageHint} />}
                    </Card>
                </div>
            </div>
        </section>
        
        {/* For Parents */}
        <section id="parents" className="py-20 md:py-24">
             <div className="container grid items-center gap-8 px-4 md:grid-cols-2 md:gap-16">
                 <div className="grid gap-4 md:order-last">
                    <Card className="relative overflow-hidden">
                         <CardHeader className="relative z-10">
                            <CardTitle>Visualize Family Economy</CardTitle>
                            <CardDescription>Understand how your child earns and allocates their VSD tokens.</CardDescription>
                        </CardHeader>
                        <CardContent className="relative z-10">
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
                         {parentImage && <Image src={parentImage.imageUrl} alt={parentImage.description} fill className="object-cover z-0 opacity-10" data-ai-hint={parentImage.imageHint} />}
                    </Card>
                </div>
                <div>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-primary">
                        <Users className="h-5 w-5"/>
                        <span className="font-semibold">For Parents</span>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Modernize Allowance and Chores</h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        Move beyond cash in a jar. MoneyWise gives you the tools to teach your children about digital currency, saving for goals, and the value of work. Set up recurring allowances, create one-time chores, and watch your children learn to manage their own money.
                    </p>
                    <ul className="mt-6 space-y-4">
                        <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Automate weekly allowances and create paid chores in seconds.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Gain visibility into your child's spending habits with a simple dashboard.</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Approve withdrawal requests to convert VSD tokens to real-world money or rewards.</span>
                        </li>
                    </ul>
                     <Button size="lg" asChild className="mt-8">
                        <Link href="/login">Get Started for Free</Link>
                    </Button>
                </div>
            </div>
        </section>
        
        {/* For Corporate Training */}
        <section id="corporate" className="bg-secondary py-20 md:py-24">
            <div className="container grid items-center gap-8 px-4 md:grid-cols-2 md:gap-16">
                <div>
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-primary">
                        <Briefcase className="h-5 w-5"/>
                        <span className="font-semibold">For Corporate Training</span>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Incentivize Employee Development</h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                       Boost participation and completion rates for your internal training programs. With MoneyWise, you can create a rewards-based system that awards tokens for completing courses, passing certifications, or achieving development milestones. These tokens can be redeemed for company swag, extra vacation days, or other custom prizes.
                    </p>
                    <ul className="mt-6 space-y-4">
                        <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Increase motivation and drive for internal training initiatives.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Use the admin dashboard to track employee progress and manage token distribution.</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                            <span>Design a flexible rewards catalog tailored to your company culture.</span>
                        </li>
                    </ul>
                     <Button size="lg" asChild className="mt-8">
                        <Link href="/apply">Contact Corporate Sales</Link>
                    </Button>
                </div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                   {corporateImage && <Image src={corporateImage.imageUrl} alt={corporateImage.description} fill className="object-cover" data-ai-hint={corporateImage.imageHint} />}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent"></div>
                </div>
            </div>
        </section>

         <section className="border-t py-20">
            <div className="container text-center">
                <h2 className="text-3xl font-bold tracking-tighter">Ready to Empower Your Community?</h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                    Whether you're teaching the next generation or upskilling your current one, MoneyWise provides the tools you need to succeed.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button size="lg" asChild>
                        <Link href="/apply">Become a Partner</Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                        <Link href="/faq">Read the FAQ</Link>
                    </Button>
                </div>
            </div>
        </section>
    </>
  );
}
