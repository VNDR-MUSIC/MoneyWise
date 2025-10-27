import { ArrowUpRight, CircleCheck, CreditCard, DollarSign, List, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { user, transactions, chores } from '@/lib/data';
import Link from 'next/link';

export default function DashboardPage() {
  const recentTransactions = transactions.slice(0, 5);
  const pendingChores = chores.filter((chore) => chore.status === 'pending').slice(0, 3);

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2 lg:grid-cols-2 xl:col-span-2 xl:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Wallet Balance</CardDescription>
            <CardTitle className="text-4xl text-primary">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'code' })
                .format(user.balance)
                .replace('USD', 'VSD')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">+25% from last month</div>
          </CardContent>
          <CardFooter>
            <Button>
              <CreditCard className="mr-2 h-4 w-4" />
              Transfer Tokens
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Chores Completed</CardDescription>
            <CardTitle className="text-4xl">
              {chores.filter((chore) => chore.status === 'completed').length}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              {chores.filter((chore) => chore.status === 'pending').length} chores pending
            </div>
          </CardContent>
          <CardFooter>
            <Button asChild>
              <Link href="/dashboard/chores">
                <CircleCheck className="mr-2 h-4 w-4" />
                View Chores
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Card>
          <CardHeader>
            <CardTitle>AI Financial Advisor</CardTitle>
            <CardDescription>Get personalized advice on how to manage your VSD tokens wisely.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Our AI can analyze your spending and learning to help you reach your financial goals faster.</p>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/dashboard/advisor">Get Advice</Link>
            </Button>
          </CardFooter>
        </Card>


      <div className="grid gap-4 lg:col-span-2 xl:col-span-3">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Transactions</CardTitle>
              <CardDescription>Recent transactions from your wallet.</CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/transactions">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="hidden sm:table-cell">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="font-medium">{transaction.description}</div>
                      <div className="text-sm text-muted-foreground md:inline">
                        {transaction.category}
                      </div>
                    </TableCell>
                    <TableCell
                      className={`text-right font-semibold ${
                        transaction.type === 'credit' ? 'text-green-600' : 'text-destructive'
                      }`}
                    >
                      {transaction.type === 'credit' ? '+' : '-'}{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(transaction.amount))}
                    </TableCell>
                     <TableCell className="hidden sm:table-cell">{transaction.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
