import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ApplyForm } from '@/components/apply-form';
import { Button } from '@/components/ui/button';
import Link from 'next/link';


export default function ApplyPage() {
  return (
    <div className="bg-background">
        {/* Hero Section */}
        <section className="py-20 md:py-32 text-center bg-secondary/30">
            <div className="container">
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
                    Become a MoneyWise Partner
                </h1>
                <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
                    Join a growing network of schools, businesses, and families using their own private economies to teach, engage, and empower their communities.
                </p>
                 <Button size="lg" asChild className="mt-8">
                  <Link href="#apply-form">
                    Start Your Application
                  </Link>
                </Button>
            </div>
        </section>

        {/* Application Form Section */}
        <section id="apply-form" className="py-20 md:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl">
                <Card>
                    <CardHeader className="text-center">
                    <CardTitle className="text-3xl font-extrabold tracking-tight">
                        Partner Application
                    </CardTitle>
                    <CardDescription className="mt-2 text-lg">
                        Fill out the application below to begin the process.
                        We'll review your application and contact you to discuss your use case, pricing, and next steps.
                    </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <ApplyForm />
                    </CardContent>
                </Card>
                </div>
            </div>
        </section>
    </div>
  );
}
