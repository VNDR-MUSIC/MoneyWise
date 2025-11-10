'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCollection, useFirestore } from '@/firebase';
import { useMemo, useState } from 'react';
import { collection, query } from 'firebase/firestore';
import type { Transaction, User } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Percent, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { payInterest } from './actions';


const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

export default function AdminAnalyticsPage() {
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isPayingInterest, setIsPayingInterest] = useState(false);

    const usersQuery = useMemo(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'users'));
    }, [firestore]);

    const { data: allUsers, loading: usersLoading } = useCollection<User>(usersQuery);

    const transactionsQuery = useMemo(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'transactions'));
    }, [firestore]);

    const { data: mockTransactions } = useCollection<Transaction>(transactionsQuery);

    const { roleData, totalUsers, totalBalance } = useMemo(() => {
        if (!allUsers) return { roleData: [], totalUsers: 0, totalBalance: 0 };
        
        const roleDistribution = allUsers.reduce((acc, user) => {
            if (user.role) {
                const role = user.role || 'end-user';
                acc[role] = (acc[role] || 0) + 1;
            }
            return acc;
        }, {} as Record<string, number>);

        const roleData = Object.keys(roleDistribution).map(role => ({
            name: role.charAt(0).toUpperCase() + role.slice(1),
            value: roleDistribution[role],
        }));
        
        const totalUsers = allUsers.length;
        const totalBalance = allUsers.reduce((sum, user) => sum + (user.balances?.spending ?? 0) + (user.balances?.savings ?? 0) + (user.balances?.investments ?? 0), 0);

        return { roleData, totalUsers, totalBalance };

    }, [allUsers]);

    // TODO: Replace with live aggregate query when available
    const transactionData = useMemo(() => {
        if (!mockTransactions) return [];
        return mockTransactions.reduce((acc, tx) => {
            const month = new Date(tx.date).toLocaleString('default', { month: 'short' });
            let monthEntry = acc.find(m => m.month === month);
            if (!monthEntry) {
                monthEntry = { month, credit: 0, debit: 0 };
                acc.push(monthEntry);
            }
            if (tx.type === 'deposit') {
                monthEntry.credit += tx.amount;
            } else {
                monthEntry.debit += tx.amount;
            }
            return acc;
        }, [] as { month: string; credit: number; debit: number }[]).reverse()
    }, [mockTransactions]);

    const handlePayInterest = async () => {
        setIsPayingInterest(true);
        const result = await payInterest(0.01); // Payout 1% interest
        if (result.success) {
            toast({
                title: 'Interest Paid',
                description: `Successfully paid interest to ${result.usersPaid} users. Total paid: ${result.totalInterestPaid?.toFixed(2)} VSD.`,
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Interest Payout Failed',
                description: result.error,
            });
        }
        setIsPayingInterest(false);
    }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Total Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">{usersLoading ? '...' : totalUsers}</div>
          <p className="text-xs text-muted-foreground">managed in your organization</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Total VSD in Circulation</CardTitle>
        </CardHeader>
        <CardContent>
        <div className="text-4xl font-bold">{usersLoading ? '...' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'code' }).format(totalBalance).replace('USD', 'VSD')}</div>
        <p className="text-xs text-muted-foreground">across all managed user wallets</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Savings Actions</CardTitle>
          <CardDescription>Run actions related to user savings accounts.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" disabled={isPayingInterest} onClick={handlePayInterest}>
            {isPayingInterest ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Percent className="mr-2 h-4 w-4"/>}
            {isPayingInterest ? 'Paying Interest...' : 'Pay 1% Interest to all Savers'}
          </Button>
        </CardContent>
      </Card>
      <Card className="md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle>Transaction Volume</CardTitle>
          <CardDescription>Total credits vs. debits over time (using demo data).</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={transactionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                contentStyle={{
                    background: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                }}
              />
              <Legend />
              <Bar dataKey="credit" fill="hsl(var(--chart-2))" name="Credits" radius={[4, 4, 0, 0]} />
              <Bar dataKey="debit" fill="hsl(var(--destructive))" name="Debits" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card className="md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle>User Role Distribution</CardTitle>
          <CardDescription>Breakdown of user roles in your organization.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
            {usersLoading ? <div className="h-[300px] w-full flex items-center justify-center">Loading...</div> : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={roleData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {roleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                    background: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
            )}
        </CardContent>
      </Card>
    </div>
  );
}

    