

'use client';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, CheckCircle, QrCode, Gift, Puzzle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PhysicalCardsPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'feature-7');
  const cardInHandImage = PlaceHolderImages.find(img => img.id === 'physical-card-in-hand');

  const keyAspects = [
    {
      title: 'Instant VSD Top-Up Cards',
      description: 'Hand out physical cards with unique codes that users can scan to instantly add VSD to their digital wallets.',
      icon: <Gift className="h-10 w-10 text-accent mb-4" />
    },
    {
      title: 'Scannable Chore Quests',
      description: 'Place QR code stickers on physical objects. Users scan them upon task completion to submit their work for approval.',
      icon: <Puzzle className="h-10 w-10 text-accent mb-4" />
    },
    {
      title: 'P2P & POS Transactions',
      description: 'Use a personal QR code to facilitate in-person P2P payments or transactions at a point-of-sale, like a school store.',
      icon: <QrCode className="h-10 w-10 text-accent mb-4" />
    },
    {
        title: 'Secure & One-Time Use',
        description: 'Each top-up code is single-use and securely validated against the backend to prevent fraud or duplication.',
        icon: <CheckCircle className="h-10 w-10 text-accent mb-4" />
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
               <QrCode className="h-5 w-5"/>
               <span>Feature Highlight</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              Physical Cards & QR Codes
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Bridge the gap between the digital and physical worlds. Our platform turns virtual currency into a tangible experience with scannable cards and codes, making financial literacy interactive and fun.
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
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Make Your Economy Real</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              From instant rewards to gamified chores, our physical integration brings your VSD economy to life.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {keyAspects.map((aspect) => (
              <div key={aspect.title} className="p-6 rounded-lg border bg-card hover:shadow-md transition-shadow">
                {aspect.icon}
                <h3 className="text-xl font-bold mb-2">{aspect.title}</h3>
                <p className="text-muted-foreground">{aspect.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* Benefits Section */}
      <section className="py-20 md:py-24 bg-secondary/30">
        <div className="container grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg">
             {cardInHandImage && (
                <Image
                    src={cardInHandImage.imageUrl}
                    alt={cardInHandImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={cardInHandImage.imageHint}
                />
            )}
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Boost Engagement and Delight</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Physical touchpoints create memorable, interactive experiences that drive participation.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Tangible Rewards:</span> Receiving a physical card feels more special and immediate than a digital notification.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Gamified Experience:</span> Turning chores and tasks into scannable "quests" makes them more exciting for younger users.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Streamlined Administration:</span> Easily distribute on-the-spot rewards without needing to log in and make manual deposits.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter">Ready to Bring Your Economy to Life?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Incorporate physical cards and QR codes to create an unforgettable financial literacy experience.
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
