

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BookOpen, CheckCircle, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function InteractiveLearningPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'feature-3');

  const keyAspects = [
    {
      title: 'Admin-Controlled Content',
      description: 'Partners can create, edit, and manage their own library of learning modules tailored to their audience.',
    },
    {
      title: 'Incentivized Education',
      description: 'Attach VSD token rewards to modules. Users earn as they learn, directly linking education to financial gain.',
    },
    {
      title: 'Trackable Progress',
      description: 'Admins can see which users have completed which modules, providing valuable insight into learning engagement.',
    },
    {
        title: 'Simple & Accessible',
        description: 'The learning interface is designed to be straightforward and engaging for users of all ages and technical abilities.',
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
               <BookOpen className="h-5 w-5"/>
               <span>Feature Highlight</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              Interactive Learning Modules
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Education is at the heart of MoneyWise. Our platform integrates a simple yet powerful learning management system that rewards users for acquiring new knowledge.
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
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Turn Education into an Asset</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Our learning modules are designed to be flexible, incentivizing, and easy to manage.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {keyAspects.map((aspect) => (
              <div key={aspect.title} className="p-6 rounded-lg border bg-card hover:shadow-md transition-shadow">
                <GraduationCap className="h-10 w-10 text-accent mb-4" />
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
            <Image src="https://picsum.photos/seed/learning-benefit/800/600" alt="Benefits of Learning Modules" fill className="object-cover" data-ai-hint="knowledge growth" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Empower Through Knowledge</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              By integrating education directly into your economy, you create a powerful feedback loop for success.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Boosts Financial Literacy:</span> Directly teaches core concepts in a hands-on environment.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Increases Platform ROI:</span> Provides measurable educational outcomes, adding significant value for schools and corporate partners.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Drives Positive Behavior:</span> Encourages users to invest in themselves by rewarding them for learning.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter">Ready to Make Learning Rewarding?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Integrate your curriculum or training program with our powerful, incentivized learning system.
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
