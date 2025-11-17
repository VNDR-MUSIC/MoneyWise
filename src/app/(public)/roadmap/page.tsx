

'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { VsdLogo } from '@/components/vsd-logo';
import { ArrowRight, BarChart, Bot, Building, CircuitBoard, Coins, GanttChartSquare, LineChart, Milestone, Rocket, Users, Brush, Sparkles, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const timeline = [
  {
    phase: 'Phase 1',
    title: 'The Marketplace & P2P Exchange',
    icon: <Users className="h-8 w-8" />,
    description: 'Launch an internal peer-to-peer (P2P) marketplace where users can list, buy, and sell digital items or real-world services using a new token: VSD Lite.',
    features: [
      { name: 'VSD Lite Token', description: 'A "utility" token for everyday transactions, separate from the core VSD saving token.' },
      { name: 'Item Listings', description: 'Users can create listings for digital goods (e.g., custom avatars, themes) or services (e.g., tutoring, graphic design).' },
      { name: 'Smart Escrow', description: 'Transactions are held in an automated escrow to ensure both buyer and seller are protected.' },
    ],
  },
  {
    phase: 'Phase 2',
    title: 'The Business Incubator & GSDs',
    icon: <Building className="h-8 w-8" />,
    description: 'Empower users to become entrepreneurs. The incubator allows users to form "companies" and raise capital by issuing their own unique tokens.',
    features: [
      { name: 'Company Formation', description: 'Tools for users to create a business entity, define a mission, and assign roles.' },
      { name: 'Genesis Stock Dollars (GSD)', description: 'Each new company can issue a limited supply of their own token (e.g., "Alex\'s Art Co. GSD") to represent ownership shares.' },
      { name: 'Seed Funding Rounds', description: 'Companies can raise VSD by selling their GSDs to other users in a controlled "Initial Coin Offering" (ICO) simulation.' },
    ],
  },
  {
    phase: 'Phase 3',
    title: 'The Public Market (VSD-X)',
    icon: <LineChart className="h-8 w-8" />,
    description: 'Introducing the VSD-Exchange (VSD-X), a simulated stock market where GSDs from successful companies can be publicly traded.',
    features: [
      { name: 'Live Market Data', description: 'A real-time dashboard showing the fluctuating prices of all listed GSDs, supply/demand, and trading volume.' },
      { name: 'Market & Limit Orders', description: 'Users can learn the difference between buying at the market price and setting a specific price to execute a trade.' },
      { name: 'AI Market News', description: 'A generative AI "news anchor" that reports on company performance, market trends, and simulated economic events that impact GSD prices.' },
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Bridging to the Real World',
    icon: <CircuitBoard className="h-8 w-8" />,
    description: 'Connecting the simulation to the real world of digital assets, providing the final step in a comprehensive financial education.',
    features: [
      { name: 'Crypto Exchange Integration', description: 'Safely connect to a real cryptocurrency exchange API to pull live price data for major assets like Bitcoin and Ethereum.' },
      { name: 'Paper Trading', description: 'Allow users to use their earned VSD to "paper trade" real cryptocurrencies, learning about volatility and market cycles without real risk.' },
      { name: 'Educational Modules on Web3', description: 'In-depth lessons on blockchain, NFTs, and decentralized finance (DeFi) to contextualize the simulation.' },
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Platform as a Service: White-Labeling',
    icon: <Brush className="h-8 w-8" />,
    description: 'Transforming MoneyWise into a fully customizable B2B solution for enterprise and institutional partners.',
    features: [
      { name: 'Custom Branded Cards', description: 'Order physical VSD cards featuring your own company or school logo and branding.' },
      { name: 'Themeable UI & Domain', description: 'Customize the platform’s appearance with your brand colors and host it on your own custom domain.' },
      { name: 'Full API & Webhook Access', description: 'Gain deep, programmatic access to the platform for custom integrations, reporting, and automation.' },
    ],
  },
];

function CountdownTimer() {
    const calculateTimeLeft = () => {
        const difference = +new Date('2026-06-15T00:00:00') - +new Date();
        let timeLeft = {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        };

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        setTimeLeft(calculateTimeLeft());
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    if (!isClient) {
        return (
            <div className="grid grid-cols-4 gap-4">
                {[ 'days', 'hours', 'minutes', 'seconds' ].map((interval) => (
                    <div key={interval} className="flex flex-col items-center">
                        <span className="text-3xl font-bold">--</span>
                        <span className="text-xs uppercase text-muted-foreground">{interval}</span>
                    </div>
                ))}
            </div>
        );
    }

    const timerComponents = Object.entries(timeLeft).map(([interval, value]) => (
        <div key={interval} className="flex flex-col items-center">
            <span className="text-3xl font-bold">{value.toString().padStart(2, '0')}</span>
            <span className="text-xs uppercase text-muted-foreground">{interval}</span>
        </div>
    ));

    return (
        <div className="grid grid-cols-4 gap-4">
            {timerComponents}
        </div>
    );
}

export default function RoadmapPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary text-center overflow-hidden">
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(var(--primary-rgb),0.1),rgba(255,255,255,0))]"></div>
        <div className="container relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary mb-4">
               <GanttChartSquare className="h-5 w-5"/>
               <span>Coming Soon</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              The Future of Financial Education
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
              We're building the world's first platform that takes users from basic saving to simulated stock trading and beyond. This is not just a roadmap; it's a revolution in hands-on learning.
            </p>
        </div>
      </section>

      {/* Beta Invite Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 overflow-hidden">
            <div className="grid md:grid-cols-2 items-center">
              <div className="p-8 md:p-12">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary mb-4">
                  <GanttChartSquare className="h-4 w-4" />
                  <span>VSD-X Early Access</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Become a Founding Member</h2>
                <p className="mt-2 text-muted-foreground text-lg">
                  Get early access to our most exciting upcoming features, including the VSD-Exchange. Help shape the future of financial education by providing feedback and joining our inner circle.
                </p>
                <Button asChild size="lg" className="mt-6">
                  <Link href="/founding-members">
                    Join the Beta Program <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
              <div className="flex flex-col items-center justify-center p-8 h-full bg-primary/5">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-4">
                    <Clock className="h-4 w-4" />
                    <span>Beta Invite Expires In:</span>
                </div>
                <CountdownTimer />
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-24">
        <div className="container">
          <div className="relative">
            {/* The vertical line */}
            <div className="absolute left-4 top-4 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2"></div>
            
            {timeline.map((item, index) => (
              <div key={item.phase} className="relative mb-16 pl-12 md:pl-0">
                {/* The circle on the line */}
                <div className="absolute left-4 top-4 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground md:left-1/2">
                  <Rocket className="h-4 w-4" />
                </div>
                
                <div className={`flex flex-col items-start md:items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <Card className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    <CardHeader>
                       <div className="flex items-center gap-4">
                         <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            {item.icon}
                         </div>
                         <div>
                            <CardDescription>{item.phase}</CardDescription>
                            <CardTitle className="text-2xl">{item.title}</CardTitle>
                         </div>
                       </div>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-6 text-muted-foreground">{item.description}</p>
                      <ul className="space-y-3">
                        {item.features.map(feature => (
                          <li key={feature.name} className="flex items-start gap-3">
                            <Milestone className="mt-1 h-4 w-4 flex-shrink-0 text-accent" />
                            <div>
                              <div className="font-semibold flex items-center gap-1.5">
                                {feature.name.includes('VSD') && <VsdLogo />}
                                {feature.name}
                              </div>
                              <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                  {/* Spacer for the timeline */}
                  <div className="hidden w-1/12 md:block"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter">Ready to Join the Revolution?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Be the first to know when these features launch and get a chance to become a Founding Member.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/founding-members">
                Become a Founding Member <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
