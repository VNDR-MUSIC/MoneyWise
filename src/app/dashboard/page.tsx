import { ArrowUpRight, Banknote, Landmark, MoreVertical, CreditCard, DollarSign, List, CircleCheck, Lightbulb, Users, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { user, transactions } from '@/lib/data';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartTooltipContent } from '@/components/ui/chart';

export default function DashboardPage() {
  const recentTransactions = transactions.slice(0, 5);

  const chartData = transactions
    .slice()
    .reverse()
    .reduce((acc, t) => {
        const lastBalance = acc.length > 0 ? acc[acc.length - 1].balance : user.balance;
        const newBalance = t.type === 'credit' ? lastBalance - t.amount : lastBalance + t.amount;
        acc.push({ date: t.date, balance: newBalance });
        return acc;
    }, [] as {date: string; balance: number}[]).reverse();


  return (
    <div className="grid auto-rows-max items-start gap-6 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
      <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3 xl:col-span-4 xl:grid-cols-4">
          <Card className="sm:col-span-2 xl:col-span-2 bg-gradient-to-br from-primary/90 to-primary text-primary-foreground shadow-lg">
            <CardHeader>
              <CardDescription className="text-primary-foreground/80">Wallet Balance</CardDescription>
              <CardTitle className="text-5xl tracking-tight">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'code' })
                  .format(user.balance)
                  .replace('USD', 'VSD')}
              </CardTitle>
            </CardHeader>
            <CardFooter className="gap-2">
                <Button asChild size="lg" className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-primary-foreground/20 border">
                    <Link href="#"><Send className="mr-2"/>Transfer</Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-primary-foreground/20 border">
                    <Link href="#"><Landmark className="mr-2"/>Deposit</Link>
                </Button>
            </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Chores Completed</CardDescription>
            <CardTitle className="text-4xl">
              {transactions.filter((t) => t.category === 'Chores').length}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">+5 from last week</div>
          </CardContent>
           <CardFooter>
            <Button asChild variant="outline">
              <Link href="/dashboard/chores">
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
              {transactions.filter((t) => t.category === 'Rewards').length}
            </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-xs text-muted-foreground">2 new modules available</div>
          </CardContent>
          <CardFooter>
             <Button asChild variant="outline">
              <Link href="/dashboard/advisor">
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
                  <TableHead className="hidden text-right sm:table-cell">Amount</TableHead>
                  <TableHead className="hidden text-right md:table-cell">Date</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${transaction.type === 'credit' ? 'bg-green-100 dark:bg-green-900/50' : 'bg-red-100 dark:bg-red-900/50'}`}>
                           <Banknote className={`size-5 ${transaction.type === 'credit' ? 'text-green-600' : 'text-red-500'}`} />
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
                        transaction.type === 'credit' ? 'text-green-600' : 'text-destructive'
                      }`}
                    >
                      {transaction.type === 'credit' ? '+' : '-'}{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(Math.abs(transaction.amount))}
                    </TableCell>
                     <TableCell className="hidden text-right md:table-cell">{transaction.date}</TableCell>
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
