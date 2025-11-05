'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BarChart, BookOpen, Bot, Briefcase, GraduationCap, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroSlides = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));
  const features = [
    {
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      title: 'For Educational Institutions',
      description: 'Integrate our platform into your curriculum to provide students with hands-on financial experience.',
      cta: 'Apply Now',
      href: '/apply',
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: 'For Parents',
      description: 'Teach your children the value of money, saving, and responsible spending in a controlled environment.',
      cta: 'Get Started',
      href: '/dashboard',
    },
    {
      icon: <Briefcase className="h-10 w-10 text-primary" />,
      title: 'For Corporate Training',
      description: 'Utilize our rewards system for employee training programs, incentivizing learning and development.',
      cta: 'Contact Us',
      href: '/apply',
    },
  ];

  const platformFeatures = [
    {
      icon: <BookOpen className="h-8 w-8 text-accent" />,
      title: 'Interactive Learning Modules',
      description: 'Engaging lessons on budgeting, saving, and investing.',
    },
    {
      icon: <BarChart className="h-8 w-8 text-accent" />,
      title: 'Real-time Analytics',
      description: 'Dashboards for parents and educators to track progress.',
    },
    {
      icon: <Bot className="h-8 w-8 text-accent" />,
      title: 'AI-Powered Advisor',
      description: 'Personalized tips and goals to improve financial habits.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <svg
              className="h-8 w-8 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            <span className="text-xl font-bold">MoneyWise</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/apply">Become a Partner</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/dashboard">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          <div className="container mx-auto px-4 text-center md:px-6">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                The All-in-One Platform for Financial Literacy & Rewards
              </h1>
              <p className="mt-6 text-lg text-muted-foreground md:text-xl">
                Empower students, children, or employees with real-world financial skills. Or, use our robust platform to build a custom rewards program for your organization.
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/apply">
                    Become a Partner <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                 <Button size="lg" variant="outline" asChild>
                  <Link href="/dashboard">
                    Explore Student Demo
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background to-secondary opacity-50" />
        </section>
        
        {/* Carousel Section */}
        <section className="py-12 bg-secondary">
            <div className="container mx-auto">
                <Carousel
                opts={{
                    align: 'start',
                    loop: true,
                }}
                className="w-full"
                >
                <CarouselContent>
                    {heroSlides.map((slide) => (
                    <CarouselItem key={slide.id} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1">
                        <Card className="overflow-hidden">
                            <CardContent className="relative flex aspect-video items-center justify-center p-0">
                            <Image
                                src={slide.imageUrl}
                                alt={slide.description}
                                fill
                                className="object-cover"
                                data-ai-hint={slide.imageHint}
                            />
                            </CardContent>
                        </Card>
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
                </Carousel>
            </div>
        </section>


        {/* Who It's For Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter md:text-4xl">
              A Flexible Platform for Every Need
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="flex flex-col items-center p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                   <div className="mt-6">
                    <Button asChild>
                      <Link href={feature.href}>{feature.cta}</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Platform Features Section */}
        <section className="bg-secondary py-20 md:py-32">
          <div className="container mx-auto grid items-center gap-12 px-4 md:grid-cols-2 md:px-6">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Powerful Tools for Financial Education
              </h2>
              <p className="text-muted-foreground md:text-lg">
                Our platform provides everything you need to create a robust learning environment or an effective rewards program. Partners get a dedicated sub-admin dashboard to manage their own users, tokens, and rewards.
              </p>
               <div className="pt-4">
                <Button size="lg" asChild>
                  <Link href="/apply">
                    Apply to be a Partner <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid gap-8">
              {platformFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="rounded-full bg-background p-3 shadow">{feature.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} MoneyWise. All rights reserved.</p>
          <nav className="flex gap-4">
            <Link href="#" className="text-sm hover:underline">
              Terms of Service
            </Link>
            <Link href="#" className="text-sm hover:underline">
              Privacy Policy
            </Link>
             <Link href="/apply" className="text-sm hover:underline">
              Contact Us
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
