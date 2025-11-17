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
import { collection, query, orderBy } from "firebase/firestore";
import type { Chore } from "@/lib/types";
import { useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { approveChore } from "./actions";
import { Check, PlusCircle, QrCode } from "lucide-react";
import { CreateChoreDialog } from "@/components/create-chore-dialog";
import { VsdLogo } from "@/components/vsd-logo";
import { InfoModal } from "@/components/info-modal";
import Link from "next/link";

function ChoresSkeleton() {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center justify-between p-4 border rounded-md">
            <div className="space-y-1">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </div>
    );
}

export default function AdminChoresPage() {
    const firestore = useFirestore();
    const { toast } = useToast();
    const [submittingChoreId, setSubmittingChoreId] = useState<string | null>(null);
    const [isCreateChoreOpen, setIsCreateChoreOpen] = useState(false);
    const [isVsdModalOpen, setIsVsdModalOpen] = useState(false);

    const choresQuery = useMemo(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'chores'), orderBy('title', 'asc'));
    }, [firestore]);

    const { data: chores, loading } = useCollection<Chore>(choresQuery);
    
    const handleApproveChore = async (choreId: string) => {
        setSubmittingChoreId(choreId);
        const result = await approveChore(choreId);
        if (result.success) {
            toast({
                title: "Chore Approved",
                description: "The reward has been sent to the user.",
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Approval Failed',
                description: result.error,
            });
        }
        setSubmittingChoreId(null);
    }

    const filteredChores = (status: Chore['status']) => {
        return chores?.filter(c => c.status === status) || [];
    }

    const renderTable = (data: Chore[], type: 'pending' | 'active' | 'approved') => {
        if (data.length === 0) {
            return <p className="p-6 text-center text-muted-foreground">No chores in this category.</p>;
        }

        return (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        {type !== 'active' && <TableHead>User</TableHead>}
                        <TableHead className="text-right">Reward</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((chore) => (
                        <TableRow key={chore.id}>
                            <TableCell className="font-medium">{chore.title}</TableCell>
                            {type !== 'active' && <TableCell>{chore.userName || 'N/A'}</TableCell>}
                            <TableCell className="text-right font-mono flex items-center justify-end">
                              {chore.rewardVSD.toFixed(2)}
                              <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-6 w-6 ml-1" />
                            </TableCell>
                            <TableCell className="text-center">
                                <Badge variant={
                                    chore.status === 'pending_approval' ? 'secondary' :
                                    chore.status === 'approved' ? 'default' : 'outline'
                                }>{chore.status.replace('_', ' ')}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                {chore.status === 'pending_approval' && (
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      disabled={submittingChoreId === chore.id}
                                      onClick={() => handleApproveChore(chore.id)}
                                    >
                                      <Check className="mr-2 h-4 w-4" />
                                      {submittingChoreId === chore.id ? "Approving..." : "Approve"}
                                    </Button>
                                )}
                                {chore.status === 'active' && (
                                     <Button
                                      size="sm"
                                      variant="outline"
                                      asChild
                                    >
                                        <Link href={`/dashboard/admin/chores/qr/${chore.id}`} target='_blank'>
                                            <QrCode className="mr-2 h-4 w-4" />
                                            Print QR
                                        </Link>
                                    </Button>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        )
    }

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
        <CreateChoreDialog open={isCreateChoreOpen} onOpenChange={setIsCreateChoreOpen} />
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Manage Chores</CardTitle>
                        <CardDescription>
                            Review completed chores, approve rewards, and manage available tasks.
                        </CardDescription>
                    </div>
                    <Button onClick={() => setIsCreateChoreOpen(true)}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create Chore
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="pending_approval">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="pending_approval">Pending Approval</TabsTrigger>
                        <TabsTrigger value="active">Active Chores</TabsTrigger>
                        <TabsTrigger value="approved">Approved History</TabsTrigger>
                    </TabsList>
                    <TabsContent value="pending_approval">
                       {loading ? <ChoresSkeleton /> : renderTable(filteredChores('pending_approval'), 'pending')}
                    </TabsContent>
                     <TabsContent value="active">
                       {loading ? <ChoresSkeleton /> : renderTable(filteredChores('active'), 'active')}
                    </TabsContent>
                    <TabsContent value="approved">
                       {loading ? <ChoresSkeleton /> : renderTable(filteredChores('approved'), 'approved')}
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
        </>
    );
}
