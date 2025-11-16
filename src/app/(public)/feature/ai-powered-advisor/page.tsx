

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Bot, CheckCircle, Lightbulb } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AIPoweredAdvisorPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'feature-5');

  const keyAspects = [
    {
      title: 'Personalized Goal Setting',
      description: 'The AI analyzes spending patterns and suggests achievable saving goals, helping users build positive habits over time.',
    },
    {
      title: 'Contextual Spending Insights',
      description: 'Instead of just showing data, the advisor explains it. "You\'ve spent 30% of your VSD on snacks this week. Consider packing a lunch to save!"',
    },
    {
      title: 'Learning Recommendations',
      description: 'If a user is struggling with budgeting, the AI can proactively recommend relevant learning modules to help them improve.',
    },
    {
        title: 'Safe & Scoped Advice',
        description: 'Our AI operates within a secure sandbox, providing guidance based only on platform data, ensuring privacy and age-appropriate advice.',
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
               <Bot className="h-5 w-5"/>
               <span>Feature Highlight</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              AI-Powered Financial Advisor
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Go beyond simple transactions. Our intelligent advisor provides personalized, actionable guidance to help users improve their financial literacy and make smarter decisions.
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
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Actionable Insights, Not Just Data</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              The AI Advisor turns raw data into meaningful advice, acting as a personal financial coach for every user.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {keyAspects.map((aspect) => (
              <div key={aspect.title} className="p-6 rounded-lg border bg-card hover:shadow-md transition-shadow">
                <Lightbulb className="h-10 w-10 text-accent mb-4" />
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
            <Image src="https://picsum.photos/seed/ai-benefit/800/600" alt="Benefits of AI Advisor" fill className="object-cover" data-ai-hint="data analytics" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Drive Real Behavioral Change</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              The AI Advisor is designed to foster genuine understanding and long-term financial health.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Improves Engagement:</span> Personalized tips keep users invested in their financial journey.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Reinforces Learning:</span> Connects theoretical knowledge from modules to real-world spending decisions.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Reduces Admin Burden:</span> Provides automated, scalable guidance to all users, freeing up administrators' time.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter">Ready to Add Intelligence to Your Program?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Leverage the power of AI to provide a truly personalized financial literacy experience.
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
