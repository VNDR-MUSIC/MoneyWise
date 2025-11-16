'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, CircleDashed, Loader2 } from 'lucide-react';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { LearningModule } from '@/lib/types';
import { useMemo, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { completeModule } from './actions';
import { useToast } from '@/hooks/use-toast';
import { VsdLogo } from '@/components/vsd-logo';
import { InfoModal } from '@/components/info-modal';

function ModulesSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle>
              <Skeleton className="h-6 w-32" />
            </CardTitle>
            <CardDescription>
              <Skeleton className="h-4 w-24" />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Skeleton className="h-10 w-full" />
          </CardContent>
          <CardFooter>
            <Skeleton className="h-10 w-full" />
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

export default function LearningPage() {
  const { user: authUser, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [submittingModuleId, setSubmittingModuleId] = useState<string | null>(null);
  const [isVsdModalOpen, setIsVsdModalOpen] = useState(false);

  const modulesQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'learningModules'), orderBy('title'));
  }, [firestore]);

  const { data: modules, loading: modulesLoading } = useCollection<LearningModule>(modulesQuery);
  
  const isLoading = authLoading || modulesLoading;

  const handleCompleteModule = async (moduleId: string) => {
    setSubmittingModuleId(moduleId);
    const result = await completeModule(moduleId);
    if(result.success) {
      toast({
        title: 'Module Completed!',
        description: 'You have earned VSD for completing the module.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
    setSubmittingModuleId(null);
  }

  const isCompleted = (module: LearningModule) => {
    return module.completedBy?.includes(authUser?.uid || '');
  }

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
    <Card>
        <CardHeader>
        <CardTitle>Learning Modules</CardTitle>
        <CardDescription>Complete these modules to learn about financial topics and earn VSD.</CardDescription>
        </CardHeader>
        <CardContent>
        {isLoading ? <ModulesSkeleton /> : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {modules?.map((module) => (
                <Card key={module.id} className={isCompleted(module) ? "opacity-70 bg-muted/30" : ""}>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                    {isCompleted(module) ? <CheckCircle2 className="text-green-500" /> : <CircleDashed className="text-muted-foreground" />}
                    {module.title}
                    </CardTitle>
                    <CardDescription className="flex items-center">
                    Reward: <span className="font-bold text-primary ml-1">{module.pointsReward}</span>
                     <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-6 w-6 ml-1" />
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                </CardContent>
                <CardFooter>
                    <Button 
                        className="w-full"
                        disabled={isCompleted(module) || submittingModuleId === module.id}
                        onClick={() => handleCompleteModule(module.id)}
                    >
                    {submittingModuleId === module.id ? <Loader2 className="animate-spin" /> : (isCompleted(module) ? 'Completed' : 'Mark as Complete')}
                    </Button>
                </CardFooter>
                </Card>
            ))}
            {modules?.length === 0 && !isLoading && <p className="p-6 text-muted-foreground col-span-full">No learning modules currently available. Check back later!</p>}
            </div>
        )}
        </CardContent>
    </Card>
    </>
  );
}
