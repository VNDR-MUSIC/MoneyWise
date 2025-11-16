

'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BarChart, CheckCircle, PieChart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ResponsiveContainer, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar } from 'recharts';


const sampleData = [
    { month: 'Jan', credit: 4000, debit: 2400 },
    { month: 'Feb', credit: 3000, debit: 1398 },
    { month: 'Mar', credit: 2000, debit: 9800 },
    { month: 'Apr', credit: 2780, debit: 3908 },
    { month: 'May', credit: 1890, debit: 4800 },
    { month: 'Jun', credit: 2390, debit: 3800 },
];


export default function RealTimeAnalyticsPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'feature-4');

  const keyAspects = [
    {
      title: 'Economic Health Overview',
      description: 'See the total VSD in circulation, transaction volume, and the velocity of money within your private economy.',
    },
    {
      title: 'User Engagement Metrics',
      description: 'Track key metrics like daily active users, chore completion rates, and learning module engagement.',
    },
    {
      title: 'Individual User Insights',
      description: 'Drill down into a specific user\'s activity, including their full transaction history, balances, and completed tasks.',
    },
    {
        title: 'Exportable Reports',
        description: 'Generate and download reports on user activity, transaction logs, and more for record-keeping or further analysis.',
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
               <BarChart className="h-5 w-5"/>
               <span>Feature Highlight</span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl">
              Real-time Analytics
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Make data-driven decisions. Our analytics dashboards provide a powerful, real-time view into the health of your economy and the engagement of your users.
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
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">From Raw Data to Actionable Insights</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Our dashboards are designed to be intuitive, giving you the information you need to measure success and refine your program.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {keyAspects.map((aspect) => (
              <div key={aspect.title} className="p-6 rounded-lg border bg-card hover:shadow-md transition-shadow">
                <PieChart className="h-10 w-10 text-accent mb-4" />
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
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
             <Card className="h-full w-full">
                <CardHeader>
                    <CardTitle>Sample: Transaction Volume</CardTitle>
                    <CardDescription>Credits vs. Debits Over Time</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                        <RechartsBarChart data={sampleData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                        <Legend />
                        <Bar dataKey="credit" fill="hsl(var(--chart-2))" name="Credits" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="debit" fill="hsl(var(--destructive))" name="Debits" radius={[4, 4, 0, 0]} />
                        </RechartsBarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Measure What Matters</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Understand the impact of your program and identify opportunities for improvement.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Demonstrate ROI:</span> Use concrete data to show the effectiveness of your financial literacy or rewards program to stakeholders.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Identify Power Users:</span> Recognize and reward your most engaged users to foster a positive community.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span><span className="font-semibold">Optimize Your Economy:</span> Analyze transaction flow to adjust reward rates and incentives for maximum impact.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tighter">Ready to See the Full Picture?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Get the insights you need to run a successful and impactful program.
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
