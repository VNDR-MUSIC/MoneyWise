'use client';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";
import type { User } from "@/lib/types";
import { useCollection, useFirestore, useUser } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { TransactionDialog } from "@/components/transaction-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { VsdLogo } from "@/components/vsd-logo";
import { InfoModal } from "@/components/info-modal";

function UserManagementSkeleton() {
    return (
        <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-md">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-1">
                            <Skeleton className="h-5 w-40" />
                            <Skeleton className="h-4 w-32" />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-8 w-8" />
                    </div>
                </div>
            ))}
        </div>
    );
}

  
export default function MyStudentsPage() {
    const firestore = useFirestore();
    const { user: authUser } = useUser();
    const [searchTerm, setSearchTerm] = useState('');
    const [isVsdModalOpen, setIsVsdModalOpen] = useState(false);
    const [transactionDialogState, setTransactionDialogState] = useState<{
        open: boolean;
        type: 'deposit' | 'deduct';
        user: User | null;
    }>({ open: false, type: 'deposit', user: null });


    const usersQuery = useMemo(() => {
        if (!firestore || !authUser) return null;
        // Query for users where the partnerId matches the current admin/partner's UID
        return query(collection(firestore, 'users'), where('partnerId', '==', authUser.uid));
    }, [firestore, authUser]);
    
    const { data: users, loading } = useCollection<User>(usersQuery);

    const filteredUsers = useMemo(() => {
        if (!users) return [];
        
        if (!searchTerm) return users;

        return users.filter(user => 
            (user.name && user.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [users, searchTerm]);
    
    const openTransactionDialog = (type: 'deposit' | 'deduct', user: User) => {
        setTransactionDialogState({ open: true, type, user });
    };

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
        <TransactionDialog 
            {...transactionDialogState}
            onOpenChange={(open) => setTransactionDialogState(s => ({ ...s, open }))}
        />
        <Card>
        <CardHeader>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <CardTitle>My Students</CardTitle>
                    <CardDescription>
                    Manage the students associated with your account.
                    </CardDescription>
                </div>
                <div className="relative w-full sm:w-auto">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search students..."
                        className="pl-8 sm:w-[200px] lg:w-[300px]"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
        </CardHeader>
        <CardContent>
            {loading ? <UserManagementSkeleton /> : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right flex items-center justify-end gap-1">
                    Spending Balance
                    <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-6 w-6" />
                </TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers?.map((user) => {
                const userInitials = user.name?.split(' ').map(n => n[0]).join('') || user.email?.charAt(0).toUpperCase() || 'U';
                return (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={user.photoURL || user.avatarUrl} alt={user.name} data-ai-hint="person portrait" />
                        <AvatarFallback>{userInitials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{user.name || 'N/A'}</div>
                      <div className="text-sm text-muted-foreground">
                        {user.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={user.status === 'active' ? "secondary" : "destructive"}>{user.status}</Badge>
                </TableCell>
                <TableCell className="text-right font-medium">{new Intl.NumberFormat('en-US', { style: 'decimal', minimumFractionDigits: 2 }).format(user.balances?.spending || 0)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => openTransactionDialog('deposit', user)}>Deposit</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => openTransactionDialog('deduct', user)}>Deduct</DropdownMenuItem>
                      <DropdownMenuItem>View Transactions</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
              )})}
            </TableBody>
          </Table>
            )}
             {!loading && filteredUsers?.length === 0 && (
                <p className="p-6 text-center text-muted-foreground">No students found for your account.</p>
            )}
        </CardContent>
      </Card>
      </>
    )
}
