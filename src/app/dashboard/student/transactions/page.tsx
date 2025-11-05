'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useUser, useCollection, useFirestore } from '@/firebase';
import type { Transaction } from '@/lib/types';
import { collection, query, orderBy, where } from 'firebase/firestore';
import { useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function TransactionsSkeleton() {
    return (
        <div className="space-y-2">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-md">
                    <div className="space-y-1">
                        <Skeleton className="h-5 w-40" />
                        <Skeleton className="h-4 w-24" />
                    </div>
                    <Skeleton className="h-6 w-20" />
                </div>
            ))}
        </div>
    );
}

export default function TransactionsPage() {
  const { user: authUser, loading: authLoading } = useUser();
  const firestore = useFirestore();

  const transactionsQuery = useMemo(() => {
    if (!firestore || !authUser) return null;
    return query(
      collection(firestore, 'transactions'),
      where('userId', '==', authUser.uid),
      orderBy('timestamp', 'desc')
    );
  }, [firestore, authUser]);

  const { data: transactions, loading: transactionsLoading } = useCollection<Transaction>(transactionsQuery);

  const isLoading = authLoading || transactionsLoading;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction History</CardTitle>
        <CardDescription>A detailed list of all your wallet activities.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? <TransactionsSkeleton /> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead className="hidden sm:table-cell">Category</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions?.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.description}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline">{transaction.category}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{new Date(transaction.timestamp).toLocaleDateString()}</TableCell>
                  <TableCell
                    className={`text-right font-semibold ${
                      transaction.type === 'deposit' ? 'text-green-600' : 'text-destructive'
                    }`}
                  >
                     {transaction.type === 'deposit' ? '+' : '-'}{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'code' }).format(Math.abs(transaction.amount)).replace('USD', 'VSD')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        {transactions?.length === 0 && !isLoading && <p className="p-6 text-center text-muted-foreground">You haven't made any transactions yet.</p>}
      </CardContent>
    </Card>
  );
}
