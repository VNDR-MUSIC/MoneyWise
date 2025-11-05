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
import { ArrowRight, BarChart, BookOpen, Bot, Briefcase, GraduationCap, Users, Landmark, ShieldCheck, TrendingUp, HandCoins } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroSlides = PlaceHolderImages.filter(img => img.id.startsWith('hero-'));
  const useCases = [
    {
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      title: 'For Educational Institutions',
      description: 'Integrate our platform into your curriculum to provide students with hands-on financial experience in a safe, controlled environment.',
      cta: 'Learn More',
      href: '/use-cases#education',
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: 'For Parents',
      description: 'Teach your children the value of money, saving, and responsible spending. Manage allowances and chores with ease.',
      cta: 'Learn More',
      href: '/use-cases#parents',
    },
    {
      icon: <Briefcase className="h-10 w-10 text-primary" />,
      title: 'For Corporate Training',
      description: 'Utilize our rewards system for employee training programs, incentivizing learning, development, and performance.',
      cta: 'Learn More',
      href: '/use-cases#corporate',
    },
  ];

  const platformFeatures = [
    {
      icon: <Landmark className="h-8 w-8 text-accent" />,
      title: 'Private Token Economies',
      description: 'Create and manage your own virtual currency (VSD tokens) for your school, family, or company.',
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-accent" />,
        title: 'Sub-Admin Dashboards',
        description: 'Partners get a dedicated dashboard to manage users, distribute tokens, and oversee all activity within their group.',
    },
    {
      icon: <BookOpen className="h-8 w-8 text-accent" />,
      title: 'Interactive Learning Modules',
      description: 'Engaging lessons on budgeting, saving, and investing that can be tied to token rewards.',
    },
    {
      icon: <BarChart className="h-8 w-8 text-accent" />,
      title: 'Real-time Analytics',
      description: 'Dashboards for parents and educators to track progress, spending habits, and learning milestones.',
    },
    {
      icon: <Bot className="h-8 w-8 text-accent" />,
      title: 'AI-Powered Advisor',
      description: 'Personalized tips and goals for users to improve their financial habits, based on their own activity.',
    },
    {
        icon: <HandCoins className="h-8 w-8 text-accent" />,
        title: 'Customizable Rewards System',
        description: 'Define your own system for rewards, chores, payroll, and even interest to simulate a real-world economy.',
    },
  ];
  
  const testimonials = [
      {
        quote: "MoneyWise transformed how we teach financial literacy. The students are more engaged than ever, and the admin dashboard gives us complete control.",
        name: "Dr. Evelyn Reed",
        title: "Principal, Northwood High",
        avatar: "https://picsum.photos/seed/12/100/100"
      },
      {
        quote: "As a parent, this is the tool I've been waiting for. My kids are finally learning to budget their allowance, and I can easily track their chores and spending.",
        name: "Jane Doe",
        title: "Parent",
        avatar: "https://picsum.photos/seed/11/100/100"
      },
       {
        quote: "We use MoneyWise for our new-hire training program. The ability to reward completed modules with tokens has dramatically improved engagement and knowledge retention.",
        name: "John Smith",
        title: "HR Director, TechCorp",
        avatar: "https://picsum.photos/seed/15/100/100"
      },
  ]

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
           <nav className="hidden items-center gap-6 md:flex">
                <Link href="/use-cases" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                    Use Cases
                </Link>
                <Link href="/faq" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                    FAQ
                </Link>
                <Link href="/apply" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                   Become a Partner
                </Link>
            </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/login">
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
              <div className="mt-8 flex flex-wrap justify-center gap-4">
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
              {useCases.map((feature, index) => (
                <Card key={index} className="flex flex-col items-center p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{feature.description}</p>
                   <div className="mt-6">
                    <Button asChild variant="outline">
                      <Link href={feature.href}>{feature.cta}</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* How it works */}
        <section className="py-20 md:py-32 bg-secondary">
            <div className="container mx-auto px-4 md:px-6 text-center">
                 <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                    Get Started in 3 Simple Steps
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
                    Launch your own private financial ecosystem with ease.
                </p>
                <div className="relative mt-12 grid gap-8 md:grid-cols-3">
                    <div className="absolute left-0 right-0 top-1/2 hidden -translate-y-1/2 md:block">
                        <svg className="w-full h-1" preserveAspectRatio="none" viewBox="0 0 100 1">
                            <path d="M 0,0.5 L 100,0.5" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="8, 8"/>
                        </svg>
                    </div>
                    <div className="relative flex flex-col items-center gap-4 p-6 rounded-lg bg-background shadow-lg">
                        <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">1</div>
                        <h3 className="text-xl font-bold">Apply to Partner</h3>
                        <p className="text-muted-foreground">Submit your application with your use case. We'll contact you to finalize the details and pricing.</p>
                    </div>
                     <div className="relative flex flex-col items-center gap-4 p-6 rounded-lg bg-background shadow-lg">
                        <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">2</div>
                        <h3 className="text-xl font-bold">Customize Your Program</h3>
                        <p className="text-muted-foreground">Use your admin dashboard to add users, set up chores, create learning modules, and define rewards.</p>
                    </div>
                     <div className="relative flex flex-col items-center gap-4 p-6 rounded-lg bg-background shadow-lg">
                        <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">3</div>
                        <h3 className="text-xl font-bold">Launch & Empower</h3>
                        <p className="text-muted-foreground">Onboard your users and start teaching financial literacy or incentivizing performance with VSD tokens.</p>
                    </div>
                </div>
                 <Button size="lg" asChild className="mt-12">
                  <Link href="/apply">
                    Apply Today <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
            </div>
        </section>

        {/* Platform Features Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto grid items-center gap-12 px-4 md:grid-cols-2 md:px-6">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">Powerful Features</div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                A Complete Toolkit for Financial Education and Engagement
              </h2>
              <p className="text-muted-foreground md:text-lg">
                Our platform provides everything you need to create a robust learning environment or an effective rewards program. Partners get a dedicated sub-admin dashboard to manage their own users, tokens, and rewards.
              </p>
               <div className="pt-4">
                <Button size="lg" asChild>
                  <Link href="/apply">
                    Become a Partner <ArrowRight className="ml-2 h-4 w-4" />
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

         {/* Testimonials */}
        <section className="bg-secondary py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter md:text-4xl">
                    Trusted by Educators, Parents, and Businesses
                </h2>
                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.name} className="flex flex-col">
                            <CardContent className="pt-6 flex-1">
                                <p className="text-muted-foreground">"{testimonial.quote}"</p>
                            </CardContent>
                            <CardHeader className="flex-row items-center gap-4">
                                <Image src={testimonial.avatar} alt={testimonial.name} width={48} height={48} className="rounded-full" data-ai-hint="person portrait" />
                                <div>
                                    <CardTitle className="text-base">{testimonial.name}</CardTitle>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

      </main>

      <footer className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} MoneyWise. All rights reserved.</p>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/use-cases" className="text-sm hover:underline">
              Use Cases
            </Link>
             <Link href="/faq" className="text-sm hover:underline">
              FAQ
            </Link>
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

    