'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, CircleDashed, Hourglass } from 'lucide-react';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Chore } from '@/lib/types';
import { useMemo, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { completeChore } from './actions';
import { useToast } from '@/hooks/use-toast';
import { VsdLogo } from '@/components/vsd-logo';
import { InfoModal } from '@/components/info-modal';

function ChoresSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Skeleton className="h-6 w-6 rounded-full" />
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

export default function ChoresPage() {
  const { user: authUser, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [submittingChoreId, setSubmittingChoreId] = useState<string | null>(null);
  const [isVsdModalOpen, setIsVsdModalOpen] = useState(false);

  // In a real multi-tenant app, this would be filtered by the user's partner/organization
  const choresQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'chores'));
  }, [firestore]);

  const { data: chores, loading: choresLoading } = useCollection<Chore>(choresQuery);
  
  const isLoading = authLoading || choresLoading;

  const handleCompleteChore = async (choreId: string) => {
    setSubmittingChoreId(choreId);
    const result = await completeChore(choreId);
    if(result.success) {
      toast({
        title: 'Chore Submitted!',
        description: 'Your chore has been submitted for approval.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: result.error,
      });
    }
    setSubmittingChoreId(null);
  }

  const activeChores = useMemo(() => chores?.filter((chore) => chore.status === 'active') || [], [chores]);
  const pendingApprovalChores = useMemo(() => chores?.filter((chore) => chore.status === 'pending_approval' && chore.userId === authUser?.uid) || [], [chores, authUser]);
  const approvedChores = useMemo(() => chores?.filter((chore) => chore.status === 'approved' && chore.userId === authUser?.uid) || [], [chores, authUser]);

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
      <Tabs defaultValue="available" className="w-full">
        <div className="flex items-center">
          <TabsList>
            <TabsTrigger value="available">Available Chores</TabsTrigger>
            <TabsTrigger value="pending">Pending Approval</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="available">
          <Card>
            <CardHeader>
              <CardTitle>Available Chores</CardTitle>
              <CardDescription>Complete these tasks to earn VSD tokens.</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? <ChoresSkeleton /> : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {activeChores.map((chore) => (
                    <Card key={chore.id}>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <CircleDashed className="text-muted-foreground" />
                          {chore.title}
                        </CardTitle>
                        <CardDescription className="flex items-center">
                          Reward: <span className="font-bold text-primary ml-1">{chore.rewardVSD}</span>
                          <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-6 w-6 ml-1" />
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{chore.description}</p>
                      </CardContent>
                      <CardFooter>
                        <Button 
                          className="w-full"
                          disabled={submittingChoreId === chore.id}
                          onClick={() => handleCompleteChore(chore.id)}
                        >
                          {submittingChoreId === chore.id ? 'Submitting...' : 'Mark as Complete'}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                  {activeChores.length === 0 && !isLoading && <p className="p-6 text-muted-foreground col-span-full">No chores currently available. Check back later!</p>}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Pending Approval</CardTitle>
              <CardDescription>These chores are awaiting approval from an admin.</CardDescription>
            </CardHeader>
            <CardContent>
               {isLoading ? <ChoresSkeleton /> : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {pendingApprovalChores.map((chore) => (
                      <Card key={chore.id} className="border-dashed border-amber-500">
                          <CardHeader>
                          <CardTitle className="flex items-center gap-2 text-amber-600">
                              <Hourglass /> {chore.title}
                          </CardTitle>
                          <CardDescription className="flex items-center">
                              Reward: <span className="font-bold text-amber-600 ml-1">{chore.rewardVSD}</span>
                               <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-6 w-6 ml-1" />
                          </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">{chore.description}</p>
                          </CardContent>
                          <CardFooter>
                            <p className="text-xs text-muted-foreground w-full text-center">Waiting for approval...</p>
                          </CardFooter>
                      </Card>
                      ))}
                      {pendingApprovalChores.length === 0 && !isLoading && <p className="p-6 text-muted-foreground col-span-full">You have no chores pending approval.</p>}
                  </div>
               )}
            </CardContent>
          </Card>
        </TabsContent>
         <TabsContent value="completed">
          <Card>
            <CardHeader>
              <CardTitle>Completed & Approved Chores</CardTitle>
              <CardDescription>A record of all the tasks you've finished and been rewarded for.</CardDescription>
            </CardHeader>
            <CardContent>
               {isLoading ? <ChoresSkeleton /> : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {approvedChores.map((chore) => (
                      <Card key={chore.id} className="opacity-70 bg-muted/30">
                          <CardHeader>
                          <CardTitle className="flex items-center gap-2 text-green-600">
                              <CheckCircle2 /> {chore.title}
                          </CardTitle>
                          <CardDescription className="flex items-center">
                              Reward Earned: <span className="font-bold text-green-600 ml-1">{chore.rewardVSD}</span>
                               <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-6 w-6 ml-1" />
                          </CardDescription>
                          </CardHeader>
                          <CardContent>
                          <p className="text-sm text-muted-foreground">{chore.description}</p>
                          </CardContent>
                      </Card>
                      ))}
                      {approvedChores.length === 0 && !isLoading && <p className="p-6 text-muted-foreground col-span-full">No chores approved yet.</p>}
                  </div>
               )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
