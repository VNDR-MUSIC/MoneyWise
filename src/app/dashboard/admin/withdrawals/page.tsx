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
import { Button } from "@/components/ui/button";
import { useFirestore, useCollection } from "@/firebase";
import { collection, query, orderBy, doc, updateDoc } from "firebase/firestore";
import type { WithdrawalRequest } from "@/lib/types";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

function WithdrawalsSkeleton() {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center justify-between p-4 border rounded-md">
            <div className="space-y-1">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
            <div className="flex items-center gap-2">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

export default function AdminWithdrawalsPage() {
    const firestore = useFirestore();
    const { toast } = useToast();

    const requestsQuery = useMemo(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'withdrawalRequests'), orderBy('requestedAt', 'desc'));
    }, [firestore]);

    const { data: requests, loading } = useCollection<WithdrawalRequest>(requestsQuery);

    const handleUpdateRequest = (id: string, newStatus: 'approved' | 'rejected') => {
        if (!firestore) return;

        const requestRef = doc(firestore, 'withdrawalRequests', id);
        const updateData = { status: newStatus, reviewedAt: new Date().toISOString() };
        
        updateDoc(requestRef, updateData)
        .then(() => {
            toast({
                title: `Request ${newStatus}`,
                description: "The withdrawal request has been updated.",
            });
            // Here you would also trigger the transaction to deduct funds if approved.
        })
        .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
                path: requestRef.path,
                operation: 'update',
                requestResourceData: updateData,
            });
            errorEmitter.emit('permission-error', permissionError);
        });
    }

    const filteredRequests = (status: 'pending' | 'approved' | 'rejected') => {
        return requests?.filter(r => r.status === status) || [];
    }
    
    const renderTable = (data: WithdrawalRequest[]) => {
        if (data.length === 0) {
            return <p className="p-6 text-center text-muted-foreground">No requests in this category.</p>;
        }

        return (
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Requested At</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((req) => (
                    <TableRow key={req.id}>
                        <TableCell>
                            <div className="font-medium">{req.userName}</div>
                            <div className="text-xs text-muted-foreground">{req.userId}</div>
                        </TableCell>
                        <TableCell>{new Date(req.requestedAt).toLocaleString()}</TableCell>
                        <TableCell className="text-right font-mono">{req.amount.toFixed(2)} VSD</TableCell>
                        <TableCell className="text-center">
                            <Badge variant={
                                req.status === 'pending' ? 'secondary' :
                                req.status === 'approved' ? 'default' : 'destructive'
                            }>{req.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                        {req.status === 'pending' && (
                            <div className="flex gap-2 justify-end">
                                <Button size="sm" variant="outline" onClick={() => handleUpdateRequest(req.id, 'approved')}>Approve</Button>
                                <Button size="sm" variant="destructive" onClick={() => handleUpdateRequest(req.id, 'rejected')}>Reject</Button>
                            </div>
                        )}
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Withdrawals</CardTitle>
                <CardDescription>
                Review and process user withdrawal requests.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="pending">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="pending">Pending</TabsTrigger>
                        <TabsTrigger value="approved">Approved</TabsTrigger>
                        <TabsTrigger value="rejected">Rejected</TabsTrigger>
                    </TabsList>
                    <TabsContent value="pending">
                       {loading ? <WithdrawalsSkeleton /> : renderTable(filteredRequests('pending'))}
                    </TabsContent>
                    <TabsContent value="approved">
                       {loading ? <WithdrawalsSkeleton /> : renderTable(filteredRequests('approved'))}
                    </TabsContent>
                     <TabsContent value="rejected">
                       {loading ? <WithdrawalsSkeleton /> : renderTable(filteredRequests('rejected'))}
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
