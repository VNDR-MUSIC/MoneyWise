

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, CheckCircle, Gift, HandCoins } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CustomizableRewardsPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'feature-6');

  const keyAspects = [
    {
      title: 'Chore & Task Management',
      description: 'Create one-time or recurring tasks with specific VSD rewards. Approve completions to automatically trigger payouts.',
    },
    {
      title: 'Academic & Behavioral Incentives',
      description: 'Reward students for good grades, positive behavior, or participation in school activities.',
    },
    {
      title: 'Automated Payroll/Allowance',
      description: 'Set up recurring VSD payments to simulate a salary or provide a consistent allowance for children.',
    },
    {
        title: 'Custom Prize Catalogs',
        description: 'Allow users to redeem their VSD for real-world items like school supplies, snacks, or even cash withdrawals, all managed by you.',
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
               <HandCoins className="h-5 w-5"/>
               <span>Feature Highlight</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              Customizable Rewards Engine
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Define what success looks like in your community. Our flexible rewards system allows you to create a vibrant economy where users are incentivized for their efforts and achievements.
            </p>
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

      {/* Key Aspects Section */}
      <section className="py-20 md:py-24">
        <div className="container">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Build Your Economy, Your Way</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              From simple chores to complex incentive programs, the platform adapts to your needs.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {keyAspects.map((aspect) => (
              <div key={aspect.title} className="p-6 rounded-lg border bg-card hover:shadow-md transition-shadow">
                <Gift className="h-10 w-10 text-accent mb-4" />
                <h3 className="text-xl font-bold mb-2">{aspect.title}</h3>
                <p className="text-muted-foreground">{aspect.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-24 bg-secondary/30">
        <div className="container grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image src="https://picsum.photos/seed/rewards-benefit/800/600" alt="Benefits of Rewards System" fill className="object-cover" data-ai-hint="motivation success" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Motivate and Measure</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              A well-defined reward system is the engine of your private economy, driving engagement and providing clear goals.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Teaches Value of Work:</span> Directly connects effort (completing a chore) with reward (earning VSD).</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Highly Flexible:</span> Adaptable for educational milestones, corporate KPIs, or household responsibilities.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Simplifies Administration:</span> Manage all rewards, approvals, and payouts from one central dashboard.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter">Ready to Build a Thriving Economy?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Design an incentive structure that aligns with your goals and empowers your community.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/apply">
                Become a Partner <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
