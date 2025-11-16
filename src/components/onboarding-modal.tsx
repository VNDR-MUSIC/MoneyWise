'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle, PiggyBank, Rocket } from 'lucide-react';
import { VsdLogo } from './vsd-logo';
import { useToast } from '@/hooks/use-toast';
import { markOnboardingComplete } from '@/lib/auth-actions';
import { useRouter } from 'next/navigation';

interface OnboardingModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const onboardingSteps = [
  {
    icon: <VsdLogo className="h-20 w-20" />,
    title: 'Welcome to MoneyWise!',
    description: 'This quick tour will introduce you to the core features of your new financial dashboard. Get ready to earn, save, and learn!',
  },
  {
    icon: <PiggyBank className="h-20 w-20 text-primary" />,
    title: 'Your Digital Wallet',
    description: 'This is where your VSD (Virtual School Dollars) are stored. You have separate balances for Spending, Savings, and Investing. You can earn VSD by completing chores and learning modules.',
  },
  {
    icon: <CheckCircle className="h-20 w-20 text-primary" />,
    title: 'Completing Chores',
    description: 'Your parent or teacher can assign chores with VSD rewards. Once you complete a chore, submit it for approval. After it\'s approved, the VSD will be added to your spending balance automatically.',
  },
  {
    icon: <BookOpen className="h-20 w-20 text-primary" />,
    title: 'Learning Modules',
    description: 'Knowledge is power... and it also pays! Complete short, educational modules on financial topics to earn VSD and sharpen your money skills.',
  },
  {
    icon: <Rocket className="h-20 w-20 text-primary" />,
    title: "You're All Set!",
    description: 'You\'re now ready to start your financial journey. What would you like to do first?',
  },
];


export function OnboardingModal({ isOpen, onOpenChange }: OnboardingModalProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);
  
  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

  const handleFinish = async () => {
    try {
        await markOnboardingComplete();
        onOpenChange(false);
        toast({
            title: "Let's Go!",
            description: "Your dashboard is ready.",
        });
    } catch (error) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not save onboarding status. You may see this again."
        })
    }
  }

  const handleFinishAndNavigate = (path: string) => async () => {
    await handleFinish();
    router.push(path);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl p-0 border-0">
        <Carousel setApi={setApi} className="w-full">
            <div className="p-8">
                <CarouselContent>
                    {onboardingSteps.map((step, index) => (
                    <CarouselItem key={index}>
                        <div className="flex flex-col items-center text-center gap-4 min-h-[280px] justify-center">
                            <div className="mb-4">{step.icon}</div>
                            <h2 className="text-2xl font-bold">{step.title}</h2>
                            <p className="text-muted-foreground max-w-md mx-auto">{step.description}</p>
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
            </div>

            <div className="bg-muted/50 p-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={scrollPrev}
                        disabled={current === 0}
                    >
                        <ArrowLeft />
                    </Button>
                    <Progress value={(current / (count - 1)) * 100} className="flex-1" />
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={scrollNext}
                        disabled={current === count - 1}
                    >
                        <ArrowRight />
                    </Button>
                </div>

                {current === count - 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                        <Button size="lg" onClick={handleFinish}>Explore Dashboard</Button>
                        <Button size="lg" variant="secondary" onClick={handleFinishAndNavigate('/dashboard/student/chores')}>Start Earning</Button>
                    </div>
                )}
            </div>
        </Carousel>
      </DialogContent>
    </Dialog>
  );
}
