'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Lightbulb, Target, BookOpen } from 'lucide-react';
import { getAdvice } from './actions';
import type { PersonalizedSpendingAdviceOutput } from '@/ai/flows/personalized-spending-advice';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { VsdLogo } from '@/components/vsd-logo';
import { InfoModal } from '@/components/info-modal';

export default function AdvisorPage() {
  const [advice, setAdvice] = useState<PersonalizedSpendingAdviceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isVsdModalOpen, setIsVsdModalOpen] = useState(false);

  const handleGetAdvice = async () => {
    setIsLoading(true);
    setError(null);
    setAdvice(null);
    try {
      const result = await getAdvice();
      setAdvice(result);
    } catch (e: any) {
      setError(e.message || 'Failed to get advice. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
     <InfoModal
        isOpen={isVsdModalOpen}
        onClose={() => setIsVsdModalOpen(false)}
        title="VSD Network"
        logoSrc="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png"
        description="VSD (Virtual School Dollar) is a virtual currency for the MoneyWise platform. It is used to teach financial literacy in a safe, controlled environment. It is not real money."
        siteUrl="https://vsd.network"
      />
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>AI Financial Advisor</CardTitle>
          <CardDescription>Get personalized saving or spending targets based on your activity.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Our AI advisor analyzes your learning progress and spending habits to provide tailored financial guidance. Click the button below to get your personalized advice.</p>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGetAdvice} disabled={isLoading} size="lg">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
            {isLoading ? 'Analyzing...' : 'Get My Advice'}
          </Button>
        </CardFooter>
      </Card>

      {error && (
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {advice && (
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-primary"/>Your Personalized Advice</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-card/50 border">
                <Target className="mt-1 h-8 w-8 shrink-0 text-accent" />
                <div>
                  <h3 className="font-semibold text-lg">Recommendation</h3>
                  <p className="text-muted-foreground text-base">{advice.spendingAdvice}</p>
                </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
                 {advice.targetAmount && (
                    <div className="flex flex-col items-center justify-center gap-2 p-6 rounded-lg bg-card/50 border">
                        <span className="text-sm text-muted-foreground">Suggested Target</span>
                        <div className="text-5xl font-bold text-accent flex items-center gap-2">
                          <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-10 w-10" />
                          {advice.targetAmount}
                        </div>
                    </div>
                )}
                <div className="flex items-start gap-4 rounded-lg bg-card/50 p-4 border">
                    <BookOpen className="mt-1 h-8 w-8 shrink-0 text-primary" />
                    <div>
                        <h3 className="font-semibold text-lg">Reasoning</h3>
                        <p className="text-muted-foreground">{advice.reasoning}</p>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
    </>
  );
}
