

import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { ArrowRight, BarChart, BookOpen, Bot, HandCoins, Landmark, QrCode, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const allFeatures = [
    {
      icon: <Landmark className="h-8 w-8 text-primary" />,
      title: 'Private Token Economies',
      description: 'Create and manage your own virtual currency.',
      link: '/feature/private-economies',
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-primary" />,
        title: 'Sub-Admin Dashboards',
        description: 'A dedicated dashboard to manage users and tokens.',
        link: '/feature/sub-admin-dashboards',
    },
    {
        icon: <QrCode className="h-8 w-8 text-primary" />,
        title: 'Physical Cards & QR Codes',
        description: 'Bridge digital and physical with redeemable cards.',
        link: '/feature/physical-cards',
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: 'Interactive Learning',
      description: 'Engaging lessons that can be tied to token rewards.',
      link: '/feature/interactive-learning',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Real-time Analytics',
      description: 'Dashboards to track progress and spending habits.',
      link: '/feature/real-time-analytics',
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Advisor',
      description: 'Personalized tips to improve financial habits.',
      link: '/feature/ai-powered-advisor',
    },
    {
        icon: <HandCoins className="h-8 w-8 text-primary" />,
        title: 'Customizable Rewards',
        description: 'Define your own system for rewards, chores, and payroll.',
        link: '/feature/customizable-rewards',
    },
];


export function MoreFeatures({ currentFeatureTitle }: { currentFeatureTitle: string }) {
    const otherFeatures = allFeatures
        .filter(feature => feature.title !== currentFeatureTitle)
        .sort(() => 0.5 - Math.random()) // Shuffle
        .slice(0, 3); // Take first 3

  return (
    <section className="py-20 md:py-24 bg-secondary/50 border-t">
      <div className="container">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Explore More Features</h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Discover other powerful tools that MoneyWise offers to enhance your financial literacy program.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherFeatures.map((feature) => (
            <Link href={feature.link} key={feature.title} className="block group">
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
  );
}
