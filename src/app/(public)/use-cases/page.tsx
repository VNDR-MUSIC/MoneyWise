

'use client';

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { GraduationCap, Users, Briefcase } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function UseCasesPage() {

  const educationImage = PlaceHolderImages.find(img => img.id === 'hero-3');
  const parentImage = PlaceHolderImages.find(img => img.id === 'hero-5');
  const corporateImage = PlaceHolderImages.find(img => img.id === 'hero-7');
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-4');

  return (
    <>
        {/* Hero */}
        <section className="relative py-20 text-center bg-secondary/30 h-[50vh] flex items-center justify-center">
            {heroImage && <Image src={heroImage.imageUrl} alt={heroImage.description} fill className="object-cover" data-ai-hint={heroImage.imageHint} />}
            <div className="absolute inset-0 bg-black/60" />
             <div className="container relative z-10">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl text-primary-foreground">A Platform for Every Goal</h1>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                    Discover how MoneyWise can be tailored to fit the unique needs of your school, family, or company.
                </p>
            </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-20 md:py-24">
            <div className="container">
                <div className="grid gap-8 md:grid-cols-3">
                    <Link href="/use-cases/education">
                        <Card className="group relative flex flex-col overflow-hidden text-left transition-all hover:shadow-xl min-h-[400px]">
                            {educationImage && <Image src={educationImage.imageUrl} alt={educationImage.description} fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint={educationImage.imageHint} />}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                            <div className="flex flex-col justify-end p-6 relative z-10 mt-auto">
                                <GraduationCap className="h-10 w-10 text-primary-foreground mb-4" />
                                <CardTitle className="text-2xl text-primary-foreground">For Education</CardTitle>
                                <CardDescription className="text-primary-foreground/80 mt-2">Integrate financial literacy into your curriculum with a safe, hands-on virtual economy for your school.</CardDescription>
                            </div>
                        </Card>
                    </Link>
                    <Link href="/use-cases/parents">
                        <Card className="group relative flex flex-col overflow-hidden text-left transition-all hover:shadow-xl min-h-[400px]">
                            {parentImage && <Image src={parentImage.imageUrl} alt={parentImage.description} fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint={parentImage.imageHint} />}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                            <div className="flex flex-col justify-end p-6 relative z-10 mt-auto">
                                <Users className="h-10 w-10 text-primary-foreground mb-4" />
                                <CardTitle className="text-2xl text-primary-foreground">For Parents</CardTitle>
                                <CardDescription className="text-primary-foreground/80 mt-2">Modernize allowances and teach your children valuable money management skills, from chores to savings goals.</CardDescription>
                            </div>
                        </Card>
                    </Link>
                    <Link href="/use-cases/corporate">
                        <Card className="group relative flex flex-col overflow-hidden text-left transition-all hover:shadow-xl min-h-[400px]">
                            {corporateImage && <Image src={corporateImage.imageUrl} alt={corporateImage.description} fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint={corporateImage.imageHint} />}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                            <div className="flex flex-col justify-end p-6 relative z-10 mt-auto">
                                <Briefcase className="h-10 w-10 text-primary-foreground mb-4" />
                                <CardTitle className="text-2xl text-primary-foreground">For Business</CardTitle>
                                <CardDescription className="text-primary-foreground/80 mt-2">Boost employee engagement and training completion with a powerful, flexible rewards and incentives program.</CardDescription>
                            </div>
                        </Card>
                    </Link>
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
    </>
  );
}

    