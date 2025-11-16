

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, CheckCircle, LayoutDashboard, ShieldCheck, Settings } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function SubAdminDashboardsPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'feature-2');

  const keyAspects = [
    {
      title: 'Centralized User Management',
      description: 'Add, view, and manage all users within your private group from a single interface.',
    },
    {
      title: 'Token Distribution & Control',
      description: 'Manually deposit or deduct VSD tokens from user wallets to handle one-off rewards or corrections.',
    },
    {
      title: 'Approval Workflows',
      description: 'Review and approve user-submitted chore completions and withdrawal requests.',
    },
    {
        title: 'Feature Flag Controls',
        description: 'Enable or disable specific features like P2P transfers or top-up cards to tailor the experience for your users.',
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
               <LayoutDashboard className="h-5 w-5"/>
               <span>Feature Highlight</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              Partner & Sub-Admin Dashboards
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Your command center for managing your private economy. Our powerful admin dashboard gives you full control and visibility over your users, content, and transactions.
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
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Complete Control at Your Fingertips</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              The sub-admin dashboard is designed for ease of use without sacrificing powerful functionality.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {keyAspects.map((aspect) => (
              <div key={aspect.title} className="p-6 rounded-lg border bg-card hover:shadow-md transition-shadow">
                <ShieldCheck className="h-10 w-10 text-accent mb-4" />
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
            <Image src="https://picsum.photos/seed/dashboard-benefit/800/600" alt="Benefits of an admin dashboard" fill className="object-cover" data-ai-hint="command center" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Empowering Administrators</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              A dedicated dashboard means you can run your program efficiently and securely.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Saves Time:</span> Centralized management reduces administrative overhead.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Ensures Security:</span> Role-based access ensures that admins only see and manage their own users.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Enables Customization:</span> Gives you the tools to tailor the platform experience to your specific goals.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter">Ready to Take Control?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Become a partner to get your own dashboard and start building your community.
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
