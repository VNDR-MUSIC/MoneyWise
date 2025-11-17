

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BarChart, BookOpen, Bot, HandCoins, Landmark, QrCode, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const allFeatures = [
    {
      icon: <Landmark className="h-8 w-8 text-primary" />,
      title: 'Private Token Economies',
      description: 'Create and manage your own virtual currency for your school, family, or company.',
      link: '/feature/private-economies',
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-primary" />,
        title: 'Sub-Admin Dashboards',
        description: 'Partners get a dedicated dashboard to manage users, distribute tokens, and oversee all activity.',
        link: '/feature/sub-admin-dashboards',
    },
     {
        icon: <HandCoins className="h-8 w-8 text-primary" />,
        title: 'Customizable Rewards',
        description: 'Define your own system for rewards, chores, and payroll to simulate a real economy.',
        link: '/feature/customizable-rewards',
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: 'Interactive Learning',
      description: 'Engaging lessons on budgeting, saving, and investing that can be tied to token rewards.',
      link: '/feature/interactive-learning',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Real-time Analytics',
      description: 'Dashboards to track progress, spending habits, and learning milestones.',
      link: '/feature/real-time-analytics',
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Advisor',
      description: 'Personalized tips and goals to improve financial habits, based on activity.',
      link: '/feature/ai-powered-advisor',
    },
    {
        icon: <QrCode className="h-8 w-8 text-primary" />,
        title: 'Physical Cards & QR Codes',
        description: 'Bridge the digital and physical worlds with redeemable cards and scannable chore codes.',
        link: '/feature/physical-cards',
    },
];

export default function FeaturesPage() {
  return (
    <div className="bg-background">
      <section className="py-20 md:py-32 text-center bg-secondary/30">
        <div className="container">
          <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
            A Complete Financial Literacy Toolkit
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
            MoneyWise provides everything you need to create, manage, and scale a private economy for education, engagement, and empowerment.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {allFeatures.map((feature) => (
              <Link href={feature.link} key={feature.title} className="block group">
                <Card className="flex flex-col text-left transition-all h-full group-hover:shadow-lg group-hover:-translate-y-1 p-6">
                  <div className="flex-shrink-0 mb-4">{feature.icon}</div>
                  <CardHeader className="p-0">
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="mt-2">{feature.description}</CardDescription>
                  </CardHeader>
                  <div className="mt-4 text-sm font-semibold text-primary flex items-center">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
