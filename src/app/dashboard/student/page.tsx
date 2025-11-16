'use client';

import { ArrowUpRight, Banknote, Landmark, MoreVertical, CircleCheck, Lightbulb, Send, PiggyBank, ArrowRightLeft, QrCode, Scan } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { useUser, useCollection, useFirestore, useDoc } from '@/firebase';
import { collection, query, orderBy, limit, doc, where } from 'firebase/firestore';
import type { Transaction, User } from '@/lib/types';
import { useMemo, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { RequestWithdrawalDialog } from '@/components/request-withdrawal-dialog';
import { TransferDialog } from '@/components/transfer-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SavingsDialog } from '@/components/savings-dialog';
import { VsdLogo } from '@/components/vsd-logo';
import { useFeatureFlags } from '@/firebase/feature-flag-provider';
import { InfoModal } from '@/components/info-modal';

function BalanceSkeleton() {
  return (
    <Card className="sm:col-span-2 xl:col-span-2">
      <CardHeader>
        <CardDescription><Skeleton className="h-4 w-24" /></CardDescription>
        <CardTitle><Skeleton className="h-12 w-48" /></CardTitle>
      </CardHeader>
      <CardFooter className="gap-2">
        <Skeleton className="h-12 w-32" />
        <Skeleton className="h-12 w-32" />
      </CardFooter>
    </Card>
  );
}

function StatCardSkeleton() {
    return (
        <Card>
            <CardHeader className="pb-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-10 w-16 mt-1" />
            </CardHeader>
            <CardContent>
                <Skeleton className="h-3 w-24" />
            </CardContent>
            <CardFooter>
                <Skeleton className="h-10 w-36" />
            </CardFooter>
        </Card>
    );
}

function RecentTransactionsSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>Your last 5 wallet movements.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
              <Skeleton className="h-5 w-16" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function formatVSD(amount: number) {
    return new Intl.NumberFormat('en-US', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 })
        .format(amount || 0);
}

export default function StudentDashboardPage() {
  const { user: authUser, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const [isWithdrawDialogOpen, setIsWithdrawDialogOpen] = useState(false);
  const [isTransferDialogOpen, setIsTransferDialogOpen] = useState(false);
  const [isSavingsDialogOpen, setIsSavingsDialogOpen] = useState(false);
  const { flags } = useFeatureFlags();
  const [isVsdModalOpen, setIsVsdModalOpen] = useState(false);

  const userDocRef = useMemo(() => {
    if (!firestore || !authUser) return null;
    return doc(firestore, 'users', authUser.uid);
  }, [firestore, authUser]);

  const { data: user, loading: userLoading } = useDoc<User>(userDocRef);

  const transactionsQuery = useMemo(() => {
    if (!firestore || !authUser) return null;
    return query(
      collection(firestore, 'transactions'),
      where('userId', '==', authUser.uid),
      orderBy('timestamp', 'desc'),
      limit(5)
    );
  }, [firestore, authUser]);

  const { data: transactions, loading: transactionsLoading } = useCollection<Transaction>(transactionsQuery);

    const choresCompletedQuery = useMemo(() => {
    if (!firestore || !authUser) return null;
    return query(
        collection(firestore, 'transactions'),
        where('userId', '==', authUser.uid),
        where('category', '==', 'Chores')
    );
  }, [firestore, authUser]);

  const { data: choreTransactions, loading: choresLoading } = useCollection(choresCompletedQuery);

  const rewardsEarnedQuery = useMemo(() => {
    if (!firestore || !authUser) return null;
    return query(
        collection(firestore, 'transactions'),
        where('userId', '==', authUser.uid),
        where('category', '==', 'Rewards')
    );
  }, [firestore, authUser]);

  const { data: rewardTransactions, loading: rewardsLoading } = useCollection(rewardsEarnedQuery);
  
  const choresCompleted = choreTransactions?.length ?? 0;
  const rewardsEarned = rewardTransactions?.length ?? 0;

  const isLoading = authLoading || userLoading || transactionsLoading || choresLoading || rewardsLoading;

  if (isLoading || !user) {
    return (
       <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3 xl:col-span-4 xl:grid-cols-4">
                <BalanceSkeleton />
                <StatCardSkeleton />
                <StatCardSkeleton />
            </div>
            <div className="grid gap-6 lg:col-span-3 xl:col-span-4">
                <RecentTransactionsSkeleton />
            </div>
        </div>
    );
  }

  const totalBalance = (user.balances?.spending ?? 0) + (user.balances?.savings ?? 0) + (user.balances?.investments ?? 0);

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
    <RequestWithdrawalDialog open={isWithdrawDialogOpen} onOpenChange={setIsWithdrawDialogOpen} user={user} />
    <TransferDialog open={isTransferDialogOpen} onOpenChange={setIsTransferDialogOpen} user={user} />
    <SavingsDialog open={isSavingsDialogOpen} onOpenChange={setIsSavingsDialogOpen} user={user} />

    <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
      <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3 xl:col-span-4 xl:grid-cols-4">
          <Card className="sm:col-span-2 xl:col-span-2 bg-gradient-to-br from-primary/90 to-primary text-primary-foreground shadow-lg">
            <CardHeader>
              <CardDescription className="text-primary-foreground/80">Total VSD Balance</CardDescription>
              <CardTitle className="text-5xl tracking-tight flex items-center gap-2">
                <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-10 w-10" />
                {formatVSD(totalBalance)}
              </CardTitle>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="spending" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-primary/20 text-primary-foreground">
                        <TabsTrigger value="spending">Spending</TabsTrigger>
                        <TabsTrigger value="savings">Savings</TabsTrigger>
                        <TabsTrigger value="investments" disabled>Investing</TabsTrigger>
                    </TabsList>
                    <TabsContent value="spending" className="text-center pt-2">
                        <p className="text-3xl font-bold">{formatVSD(user.balances?.spending ?? 0)} VSD</p>
                    </TabsContent>
                    <TabsContent value="savings" className="text-center pt-2">
                        <p className="text-3xl font-bold">{formatVSD(user.balances?.savings ?? 0)} VSD</p>
                    </TabsContent>
                    <TabsContent value="investments" className="text-center pt-2">
                         <p className="text-3xl font-bold">{formatVSD(user.balances?.investments ?? 0)} VSD</p>
                    </TabsContent>
                </Tabs>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
                {flags.topUpCards && (
                  <Button className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-primary-foreground/20 border flex-1" asChild>
                      <Link href="/dashboard/student/redeem"><QrCode className="mr-2"/>Redeem Code</Link>
                  </Button>
                )}
                 {flags.p2pQrTransfer && (
                  <Button className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-primary-foreground/20 border flex-1" asChild>
                      <Link href="/dashboard/student/p2p-transfer"><Scan className="mr-2"/>Scan to Pay</Link>
                  </Button>
                )}
                <Button className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-primary-foreground/20 border" onClick={() => setIsTransferDialogOpen(true)}>
                    <Send className="mr-2"/>Transfer
                </Button>
                <Button variant="secondary" className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-primary-foreground/20 border" onClick={() => setIsSavingsDialogOpen(true)}>
                    <ArrowRightLeft className="mr-2"/>Move Funds
                </Button>
                 <Button variant="secondary" className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-primary-foreground/20 border" onClick={() => setIsWithdrawDialogOpen(true)}>
                    <Landmark className="mr-2"/>Withdraw
                </Button>
            </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Chores Completed</CardDescription>
            <CardTitle className="text-4xl">
              {choresCompleted}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">+5 from last week</div>
          </CardContent>
           <CardFooter>
            <Button asChild variant="outline">
              <Link href="/dashboard/student/chores">
                <CircleCheck className="mr-2" />
                View Chores
              </Link>
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Learning Rewards</CardDescription>
            <CardTitle className="text-4xl">
             {rewardsEarned}
            </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-xs text-muted-foreground">2 new modules available</div>
          </CardContent>
          <CardFooter>
             <Button asChild variant="outline">
              <Link href="/dashboard/student/advisor">
                <Lightbulb className="mr-2" />
                AI Advisor
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-6 lg:col-span-3 xl:col-span-4">
        <Card className="xl:col-span-3">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your last 5 wallet movements.</CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/student/transactions">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {transactionsLoading ? <RecentTransactionsSkeleton /> : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead className="hidden text-right sm:table-cell">Amount</TableHead>
                  <TableHead className="hidden text-right md:table-cell">Date</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions?.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${transaction.type === 'deposit' ? 'bg-green-100 dark:bg-green-900/50' : 'bg-red-100 dark:bg-red-900/50'}`}>
                           <Banknote className={`size-5 ${transaction.type === 'deposit' ? 'text-green-600' : 'text-red-500'}`} />
                        </div>
                        <div>
                            <div className="font-medium">{transaction.description}</div>
                            <div className="text-sm text-muted-foreground md:inline">
                                {transaction.category}
                            </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell
                      className={`hidden text-right font-semibold sm:table-cell ${
                        transaction.type === 'deposit' ? 'text-green-600' : 'text-destructive'
                      }`}
                    >
                      {transaction.type === 'deposit' ? '+' : '-'}{new Intl.NumberFormat('en-US', { style: 'decimal', minimumFractionDigits: 2 }).format(transaction.amount)} VSD
                    </TableCell>
                     <TableCell className="hidden text-right md:table-cell">{new Date(transaction.timestamp).toLocaleDateString()}</TableCell>
                     <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="size-8">
                                    <MoreVertical className="size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuItem>Flag as incorrect</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                     </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
             {transactions?.length === 0 && !transactionsLoading && <p className="p-6 text-center text-muted-foreground">No transactions yet.</p>}
          </CardContent>
        </Card>
      </div>
    </div>
    </>
  );
}
