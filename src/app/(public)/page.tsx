
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BarChart, BookOpen, Bot, Briefcase, GraduationCap, Users, Landmark, ShieldCheck, HandCoins, Loader2, QrCode } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { PlatformFeature } from '@/lib/types';
import { useAuth } from '@/firebase';
import { signInAnonymously } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { PhysicalCardMockup } from '@/components/physical-card-mockup';


export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-1');
  const forParentsImage = PlaceHolderImages.find(img => img.id === 'hero-5');
  const forEducationImage = PlaceHolderImages.find(img => img.id === 'hero-3');
  const forCorporateImage = PlaceHolderImages.find(img => img.id === 'hero-7');
  const auth = useAuth();
  const router = useRouter();
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const { toast } = useToast();

  const handleDemoLogin = async () => {
    if (!auth) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Demo login is currently unavailable. Please try again later.'
        });
        return;
    }
    setIsDemoLoading(true);
    try {
        await signInAnonymously(auth);
        router.push('/dashboard/student');
    } catch(error: any) {
        toast({
            variant: 'destructive',
            title: 'Demo Login Failed',
            description: 'Could not start the demo session. Please try again.'
        });
        setIsDemoLoading(false);
    }
  }

  const platformFeatures: Omit<PlatformFeature, 'imageId' | 'href'>[] = [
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
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: 'Interactive Learning Modules',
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
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-secondary/30">
          <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
            <div className="space-y-6 text-center lg:text-left">
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                Empower Your Community with a Private Economy.
              </h1>
              <p className="max-w-2xl mx-auto lg:mx-0 text-lg text-muted-foreground md:text-xl">
                The all-in-one platform to teach financial literacy, manage rewards, and build engagement using your own virtual currency.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" asChild>
                  <Link href="/apply">
                    Become a Partner <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" onClick={handleDemoLogin} disabled={isDemoLoading}>
                    {isDemoLoading ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : null}
                  Explore Student Demo
                </Button>
              </div>
            </div>
            <div className="relative h-64 lg:h-auto lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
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

        {/* Use Cases Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">A Flexible Platform for Every Goal</h2>
            <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
              Whether you're educating students, managing household chores, or incentivizing employees, MoneyWise adapts to your needs.
            </p>
          </div>
          <div className="container mx-auto mt-12 grid gap-8 md:grid-cols-3">
             <Link href="/use-cases/education" className="block group">
                <Card className="relative flex flex-col overflow-hidden text-left transition-all group-hover:shadow-xl min-h-[350px]">
                    {forEducationImage && <Image src={forEducationImage.imageUrl} alt={forEducationImage.description} fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint={forEducationImage.imageHint} />}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all group-hover:from-black/90"></div>
                    <div className="flex flex-col justify-end p-6 relative z-10 mt-auto">
                        <GraduationCap className="h-10 w-10 text-primary-foreground mb-4" />
                        <CardTitle className="text-2xl text-primary-foreground">For Education</CardTitle>
                        <p className="text-primary-foreground/80 mt-2">Integrate financial literacy into your curriculum with a safe, hands-on virtual economy for your school.</p>
                    </div>
                </Card>
             </Link>
             <Link href="/use-cases/parents" className="block group">
                <Card className="relative flex flex-col overflow-hidden text-left transition-all group-hover:shadow-xl min-h-[350px]">
                    {forParentsImage && <Image src={forParentsImage.imageUrl} alt={forParentsImage.description} fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint={forParentsImage.imageHint} />}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all group-hover:from-black/90"></div>
                    <div className="flex flex-col justify-end p-6 relative z-10 mt-auto">
                        <Users className="h-10 w-10 text-primary-foreground mb-4" />
                        <CardTitle className="text-2xl text-primary-foreground">For Parents</CardTitle>
                        <p className="text-primary-foreground/80 mt-2">Modernize allowances and teach your children valuable money management skills, from chores to savings goals.</p>
                    </div>
                </Card>
             </Link>
            <Link href="/use-cases/corporate" className="block group">
                <Card className="relative flex flex-col overflow-hidden text-left transition-all group-hover:shadow-xl min-h-[350px]">
                    {forCorporateImage && <Image src={forCorporateImage.imageUrl} alt={forCorporateImage.description} fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint={forCorporateImage.imageHint} />}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all group-hover:from-black/90"></div>
                    <div className="flex flex-col justify-end p-6 relative z-10 mt-auto">
                        <Briefcase className="h-10 w-10 text-primary-foreground mb-4" />
                        <CardTitle className="text-2xl text-primary-foreground">For Business</CardTitle>
                        <p className="text-primary-foreground/80 mt-2">Boost employee engagement and training completion with a powerful, flexible rewards and incentives program.</p>
                    </div>
                </Card>
            </Link>
          </div>
        </section>

        {/* Platform Features Section */}
        <section className="py-20 md:py-32 bg-secondary/30">
          <div className="container mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">A Complete Toolkit for Success</h2>
              <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
                MoneyWise provides everything you need to create, manage, and scale your own financial ecosystem.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {platformFeatures.map((feature) => (
                <Card key={feature.title} className="p-6 flex flex-col items-start gap-4 h-full hover:bg-card/70 hover:shadow-lg transition-all">
                  <Link href={feature.link || '#'} className="block h-full w-full">
                    <div className="flex-shrink-0">{feature.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold">{feature.title}</h3>
                      <p className="text-muted-foreground mt-1">{feature.description}</p>
                    </div>
                  </Link>
                </Card>
              ))}
               <Card className="p-6 flex flex-col items-start gap-4 h-full hover:bg-card/70 hover:shadow-lg transition-all lg:flex-row lg:items-center xl:col-span-2">
                 <Link href={'/features/physical-cards'} className="flex flex-col lg:flex-row items-start lg:items-center gap-4 w-full">
                    <div className="flex-shrink-0"><QrCode className="h-8 w-8 text-primary" /></div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold">Physical Cards & QR Codes</h3>
                      <p className="text-muted-foreground mt-1">Bridge the digital and physical worlds with redeemable cards and scannable chore codes.</p>
                    </div>
                    <PhysicalCardMockup className="mt-4 lg:mt-0 !w-60 !max-w-none" />
                  </Link>
                </Card>
            </div>
          </div>
        </section>
        
        {/* How it works */}
        <section className="py-20 md:py-32">
            <div className="container mx-auto text-center">
                 <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                    Get Started in Minutes
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
                    Launch your private financial ecosystem in three simple steps.
                </p>
                <div className="relative mt-16 grid gap-8 md:grid-cols-3">
                    <div className="absolute left-0 right-0 top-1/2 hidden -translate-y-1/2 md:block">
                        <svg className="w-full h-1" preserveAspectRatio="none" viewBox="0 0 100 1">
                            <path d="M 0,0.5 L 100,0.5" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="8, 8"/>
                        </svg>
                    </div>
                    <div className="relative flex flex-col items-center gap-4 p-6">
                        <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-2xl mb-4 border-8 border-background">1</div>
                        <h3 className="text-xl font-bold">Apply to Partner</h3>
                        <p className="text-muted-foreground">Submit your application with your use case. We'll contact you to finalize the details.</p>
                    </div>
                     <div className="relative flex flex-col items-center gap-4 p-6">
                        <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-2xl mb-4 border-8 border-background">2</div>
                        <h3 className="text-xl font-bold">Customize Your Program</h3>
                        <p className="text-muted-foreground">Use your admin dashboard to add users, set up rewards, and define the rules of your economy.</p>
                    </div>
                     <div className="relative flex flex-col items-center gap-4 p-6">
                        <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-2xl mb-4 border-8 border-background">3</div>
                        <h3 className="text-xl font-bold">Launch & Empower</h3>
                        <p className="text-muted-foreground">Onboard your users and start teaching financial literacy or incentivizing performance.</p>
                    </div>
                </div>
                 <Button size="lg" asChild className="mt-12">
                  <Link href="/apply">
                    Apply Today <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
            </div>
        </section>

         {/* Testimonials */}
        <section className="bg-secondary/30 py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter md:text-4xl">
                    Trusted by Educators, Parents, and Businesses
                </h2>
                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.name} className="flex flex-col bg-background/50">
                            <CardContent className="pt-6 flex-1">
                                <p className="text-lg text-foreground">"{testimonial.quote}"</p>
                            </CardContent>
                            <CardHeader className="flex-row items-center gap-4 pt-4">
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
    </div>
  );
}

    
