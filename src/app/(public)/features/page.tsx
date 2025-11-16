
'use client';

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Landmark, ShieldCheck, QrCode, BookOpen, BarChart, Bot, HandCoins, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { PlatformFeature } from '@/lib/types';


export default function FeaturesPage() {

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-4');

  const platformFeatures: Omit<PlatformFeature, 'imageId'>[] = [
    {
      icon: <Landmark className="h-8 w-8 text-primary" />,
      title: 'Private Token Economies',
      description: 'Create and manage your own virtual currency for your school, family, or company.',
      link: '/features/private-economies',
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-primary" />,
        title: 'Sub-Admin Dashboards',
        description: 'Partners get a dedicated dashboard to manage users, distribute tokens, and oversee all activity.',
        link: '/features/sub-admin-dashboards',
    },
    {
        icon: <QrCode className="h-8 w-8 text-primary" />,
        title: 'Physical Cards & QR Codes',
        description: 'Bridge the digital and physical worlds with redeemable top-up cards and scannable chore codes.',
        link: '/features/physical-cards',
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: 'Interactive Learning',
      description: 'Engaging lessons on budgeting, saving, and investing that can be tied to token rewards.',
      link: '/features/interactive-learning',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Real-time Analytics',
      description: 'Dashboards to track progress, spending habits, and learning milestones.',
      link: '/features/real-time-analytics',
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Advisor',
      description: 'Personalized tips and goals to improve financial habits, based on activity.',
      link: '/features/ai-powered-advisor',
    },
    {
        icon: <HandCoins className="h-8 w-8 text-primary" />,
        title: 'Customizable Rewards',
        description: 'Define your own system for rewards, chores, and payroll to simulate a real economy.',
        link: '/features/customizable-rewards',
    },
  ];

  return (
    <>
        {/* Hero */}
        <section className="relative py-20 text-center bg-secondary/30 h-[50vh] flex items-center justify-center">
            {heroImage && <Image src={heroImage.imageUrl} alt={heroImage.description} fill className="object-cover" data-ai-hint={heroImage.imageHint} />}
            <div className="absolute inset-0 bg-black/60" />
             <div className="container relative z-10">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl text-primary-foreground">A Complete Toolkit</h1>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                    Explore every feature that makes MoneyWise the most powerful financial literacy platform.
                </p>
            </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-24">
            <div className="container">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {platformFeatures.map((feature) => (
                <Link href={feature.link || '#'} key={feature.title} className="block group">
                    <Card className="flex flex-col text-left transition-all h-full group-hover:shadow-lg group-hover:-translate-y-1 p-6">
                        <div className="flex-shrink-0 mb-4">{feature.icon}</div>
                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                        <CardDescription className="mt-2 flex-1">{feature.description}</CardDescription>
                        <div className="mt-4 text-sm font-semibold text-primary flex items-center">
                            Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </div>
                    </Card>
                </Link>
              ))}
            </div>
            </div>
        </section>

         <section className="border-t py-20 bg-secondary/30">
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
