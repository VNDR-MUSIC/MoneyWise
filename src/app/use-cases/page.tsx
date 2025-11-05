'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, GraduationCap, Users, Briefcase } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const educationData = [
    { name: 'Before MoneyWise', Engagement: 45, "Knowledge Retained": 30 },
    { name: 'After MoneyWise', Engagement: 85, "Knowledge Retained": 75 },
];

const parentData = [
    { name: 'Allowance', value: 400 },
    { name: 'Chores', value: 300 },
    { name: 'Gifts', value: 200 },
    { name: 'Savings', value: 100 },
];
const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];


export default function UseCasesPage() {

  const educationImage = PlaceHolderImages.find(img => img.id === 'hero-3');
  const parentImage = PlaceHolderImages.find(img => img.id === 'hero-5');
  const corporateImage = PlaceHolderImages.find(img => img.id === 'hero-7');


  return (
    <div className="bg-background">
       {/* Header */}
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                <svg className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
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

        <main>
             {/* Hero */}
            <section className="py-20 text-center bg-secondary">
                 <div className="container">
                    <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl">A Platform for Every Goal</h1>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                        Discover how MoneyWise can be tailored to fit the unique needs of your school, family, or company.
                    </p>
                </div>
            </section>

            {/* For Educational Institutions */}
            <section id="education" className="py-20 md:py-24">
                <div className="container grid items-center gap-8 px-4 md:grid-cols-2 md:gap-16">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-primary">
                            <GraduationCap className="h-5 w-5"/>
                            <span className="font-semibold">For Educational Institutions</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Gamify Financial Education</h2>
                        <p className="mt-4 text-muted-foreground md:text-lg">
                            Transform your classroom with a hands-on approach to financial literacy. MoneyWise allows you to create a virtual economy where students earn tokens for academic achievements, good behavior, or completing learning modules. They learn to budget, save, and spend in a safe, engaging environment.
                        </p>
                        <ul className="mt-6 space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Boost student engagement with a rewards-based system.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Track individual and class-wide progress with a powerful admin dashboard.</span>
                            </li>
                             <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Customize learning modules and rewards to fit your curriculum.</span>
                            </li>
                        </ul>
                         <Button size="lg" asChild className="mt-8">
                            <Link href="/apply">Apply for your School</Link>
                        </Button>
                    </div>
                    <div className="grid gap-4">
                        <Card>
                             <CardHeader>
                                <CardTitle>Student Engagement & Learning</CardTitle>
                                <CardDescription>See the impact of gamified learning on student participation and knowledge retention.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <BarChart data={educationData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis unit="%" />
                                    <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                                    <Legend />
                                    <Bar dataKey="Engagement" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="Knowledge Retained" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                         {educationImage && <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                           <Image src={educationImage.imageUrl} alt={educationImage.description} fill className="object-cover" data-ai-hint={educationImage.imageHint} />
                        </div>}
                    </div>
                </div>
            </section>
            
            {/* For Parents */}
            <section id="parents" className="bg-secondary py-20 md:py-24">
                 <div className="container grid items-center gap-8 px-4 md:grid-cols-2 md:gap-16">
                     <div className="grid gap-4 md:order-last">
                        <Card>
                             <CardHeader>
                                <CardTitle>Visualize Family Economy</CardTitle>
                                <CardDescription>Understand how your child earns and allocates their VSD tokens.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <PieChart>
                                        <Pie data={parentData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                         {parentData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                        {parentImage && <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                           <Image src={parentImage.imageUrl} alt={parentImage.description} fill className="object-cover" data-ai-hint={parentImage.imageHint} />
                        </div>}
                    </div>
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-primary">
                            <Users className="h-5 w-5"/>
                            <span className="font-semibold">For Parents</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Modernize Allowance and Chores</h2>
                        <p className="mt-4 text-muted-foreground md:text-lg">
                            Move beyond cash in a jar. MoneyWise gives you the tools to teach your children about digital currency, saving for goals, and the value of work. Set up recurring allowances, create one-time chores, and watch your children learn to manage their own money.
                        </p>
                        <ul className="mt-6 space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Automate weekly allowances and create paid chores in seconds.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Gain visibility into your child's spending habits with a simple dashboard.</span>
                            </li>
                             <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Approve withdrawal requests to convert VSD tokens to real-world money or rewards.</span>
                            </li>
                        </ul>
                         <Button size="lg" asChild className="mt-8">
                            <Link href="/login">Get Started for Free</Link>
                        </Button>
                    </div>
                </div>
            </section>
            
            {/* For Corporate Training */}
            <section id="corporate" className="py-20 md:py-24">
                <div className="container grid items-center gap-8 px-4 md:grid-cols-2 md:gap-16">
                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-primary">
                            <Briefcase className="h-5 w-5"/>
                            <span className="font-semibold">For Corporate Training</span>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Incentivize Employee Development</h2>
                        <p className="mt-4 text-muted-foreground md:text-lg">
                           Boost participation and completion rates for your internal training programs. With MoneyWise, you can create a rewards-based system that awards tokens for completing courses, passing certifications, or achieving development milestones. These tokens can be redeemed for company swag, extra vacation days, or other custom prizes.
                        </p>
                        <ul className="mt-6 space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Increase motivation and drive for internal training initiatives.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Use the admin dashboard to track employee progress and manage token distribution.</span>
                            </li>
                             <li className="flex items-start gap-3">
                                <CheckCircleIcon className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                                <span>Design a flexible rewards catalog tailored to your company culture.</span>
                            </li>
                        </ul>
                         <Button size="lg" asChild className="mt-8">
                            <Link href="/apply">Contact Corporate Sales</Link>
                        </Button>
                    </div>
                    <div>
                       {corporateImage && <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                           <Image src={corporateImage.imageUrl} alt={corporateImage.description} fill className="object-cover" data-ai-hint={corporateImage.imageHint} />
                        </div>}
                    </div>
                </div>
            </section>

             <section className="border-t py-20">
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
        </main>
        
        <footer className="border-t">
            <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
                <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} MoneyWise. All rights reserved.</p>
                <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                    <Link href="/use-cases" className="text-sm hover:underline">Use Cases</Link>
                    <Link href="/faq" className="text-sm hover:underline">FAQ</Link>
                    <Link href="#" className="text-sm hover:underline">Terms of Service</Link>
                    <Link href="#" className="text-sm hover:underline">Privacy Policy</Link>
                    <Link href="/apply" className="text-sm hover:underline">Contact Us</Link>
                </nav>
            </div>
      </footer>
    </div>
  );
}

function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}

    