'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, CircleDashed } from 'lucide-react';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Chore } from '@/lib/types';
import { useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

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

  const choresQuery = useMemo(() => {
    if (!firestore || !authUser) return null;
    return query(
      collection(firestore, 'users', authUser.uid, 'chores')
    );
  }, [firestore, authUser]);

  const { data: chores, loading: choresLoading } = useCollection<Chore>(choresQuery);
  
  const isLoading = authLoading || choresLoading;

  const pendingChores = useMemo(() => chores?.filter((chore) => chore.status === 'pending') || [], [chores]);
  const completedChores = useMemo(() => chores?.filter((chore) => chore.status === 'completed' || chore.status === 'approved') || [], [chores]);

  return (
    <Tabs defaultValue="pending" className="w-full">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="pending">
        <Card>
          <CardHeader>
            <CardTitle>Pending Chores</CardTitle>
            <CardDescription>Complete these tasks to earn VSD tokens.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <ChoresSkeleton /> : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pendingChores.map((chore) => (
                  <Card key={chore.id}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CircleDashed className="text-muted-foreground" />
                        {chore.title}
                      </CardTitle>
                      <CardDescription>
                        Reward: <span className="font-bold text-primary">{chore.reward} VSD</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{chore.description}</p>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full">Mark as Complete</Button>
                    </CardFooter>
                  </Card>
                ))}
                {pendingChores.length === 0 && !isLoading && <p className="p-6 text-muted-foreground col-span-full">No pending chores. Great job!</p>}
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="completed">
        <Card>
          <CardHeader>
            <CardTitle>Completed Chores</CardTitle>
            <CardDescription>A record of all the tasks you've finished.</CardDescription>
          </CardHeader>
          <CardContent>
             {isLoading ? <ChoresSkeleton /> : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {completedChores.map((chore) => (
                    <Card key={chore.id} className="opacity-70">
                        <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-green-600">
                            <CheckCircle2 /> {chore.title}
                        </CardTitle>
                        <CardDescription>
                            Reward: <span className="font-bold text-green-600">{chore.reward} VSD</span>
                        </CardDescription>
                        </CardHeader>
                        <CardContent>
                        <p className="text-sm text-muted-foreground">{chore.description}</p>
                        </CardContent>
                    </Card>
                    ))}
                    {completedChores.length === 0 && !isLoading && <p className="p-6 text-muted-foreground col-span-full">No chores completed yet.</p>}
                </div>
             )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
