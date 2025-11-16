

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { VsdLogo } from '@/components/vsd-logo';
import { ArrowRight, CheckCircle, Landmark, Lock, University } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PrivateEconomiesPage() {
  const keyAspects = [
    {
      title: 'Closed-Loop System',
      description: 'Your economy is entirely self-contained. VSD tokens are created, earned, and spent only within your designated user group.',
    },
    {
      title: 'Full Control Over Money Supply',
      description: 'As a partner, you receive a VSD budget and have the authority to issue tokens as rewards, creating and managing your own money supply.',
    },
    {
      title: 'Safe & Secure Transactions',
      description: 'All transactions are logged on a secure ledger. The system is designed to prevent fraud and unauthorized activity.',
    },
    {
        title: 'Simulates Real-World Finance',
        description: 'Teach users about earning, spending, saving, and transfers in a controlled environment without real-world financial risk.',
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
               <Landmark className="h-5 w-5"/>
               <span>Feature Highlight</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              Private Token Economies
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              The core of the MoneyWise platform. We give you the power to create a fully-functional, private virtual economy for your school, family, or business.
            </p>
          </div>
          <div className="relative h-80 lg:h-[450px]">
            <div className="absolute w-[70%] h-[80%] right-0 top-0 rounded-2xl shadow-2xl overflow-hidden group">
                 <Image
                    src="https://images.unsplash.com/photo-1732111816779-aeec50f788ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxhYnN0cmFjdCUyMGVjb25vbXl8ZW58MHx8fHwxNzYyMzU2MTgzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Abstract image representing economy"
                    fill
                    className="object-cover"
                    data-ai-hint="abstract economy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div className="absolute w-[60%] h-[60%] left-0 bottom-0 rounded-2xl shadow-2xl bg-primary/80 backdrop-blur-md border-4 border-primary/50 flex items-center justify-center p-8">
                <VsdLogo className="h-full w-full opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Aspects Section */}
      <section className="py-20 md:py-24">
        <div className="container">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">A Sandbox for Real-World Finance</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Our platform provides all the tools you need to build and manage a safe, educational, and engaging financial ecosystem.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {keyAspects.map((aspect) => (
              <div key={aspect.title} className="p-6 rounded-lg border bg-card hover:shadow-md transition-shadow">
                <Lock className="h-10 w-10 text-accent mb-4" />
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
            <Image src="https://picsum.photos/seed/economy-benefit/800/600" alt="Benefits of a private economy" fill className="object-cover" data-ai-hint="financial growth" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Why a Private Economy?</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              A closed-loop economy provides a safe and powerful environment for education and engagement.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Risk-Free Learning:</span> Users can make mistakes and learn from them without any real financial consequences.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Full Control and Visibility:</span> Admins have a god-mode view of their economy, allowing for complete oversight and control.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Customizable Rules:</span> You define the rules. Set earning rates, prices, and rewards to match your specific educational or engagement goals.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Roadmap Teaser Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center bg-gradient-to-br from-primary to-accent/80 text-primary-foreground rounded-2xl p-10 md:p-16">
            <h2 className="text-3xl font-extrabold tracking-tighter">Beyond the Sandbox: The Future is a Marketplace</h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              We're building the next generation of financial education. Soon, your private economy will become a launchpad for understanding entrepreneurship, stock markets, and P2P trading.
            </p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/roadmap">
                  Explore the Roadmap <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
