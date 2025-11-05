'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { chores } from '@/lib/data';
import { CheckCircle2, CircleDashed } from 'lucide-react';

export default function ChoresPage() {
  const pendingChores = chores.filter((chore) => chore.status === 'pending');
  const completedChores = chores.filter((chore) => chore.status === 'completed');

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
          <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
             {pendingChores.length === 0 && <p className="p-6 text-muted-foreground">No pending chores. Great job!</p>}
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="completed">
        <Card>
          <CardHeader>
            <CardTitle>Completed Chores</CardTitle>
            <CardDescription>A record of all the tasks you've finished.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
            {completedChores.length === 0 && <p className="p-6 text-muted-foreground">No chores completed yet.</p>}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
