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
import { Button } from "@/components/ui/button";
import { useFirestore, useCollection } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import type { LearningModule } from "@/lib/types";
import { useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle, Users } from "lucide-react";
import { CreateModuleDialog } from "@/components/create-module-dialog";
import { VsdLogo } from "@/components/vsd-logo";
import { InfoModal } from "@/components/info-modal";

function ModulesSkeleton() {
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

export default function AdminLearningPage() {
    const firestore = useFirestore();
    const [isCreateModuleOpen, setIsCreateModuleOpen] = useState(false);
    const [isVsdModalOpen, setIsVsdModalOpen] = useState(false);

    const modulesQuery = useMemo(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'learningModules'), orderBy('title', 'asc'));
    }, [firestore]);

    const { data: modules, loading } = useCollection<LearningModule>(modulesQuery);
    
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
        <CreateModuleDialog open={isCreateModuleOpen} onOpenChange={setIsCreateModuleOpen} />
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Learning Modules</CardTitle>
                        <CardDescription>
                            Create and manage educational content for your users.
                        </CardDescription>
                    </div>
                    <Button onClick={() => setIsCreateModuleOpen(true)}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create Module
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                {loading ? <ModulesSkeleton /> : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right">Reward</TableHead>
                                <TableHead className="text-center">Completions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {modules?.map((module) => (
                                <TableRow key={module.id}>
                                    <TableCell className="font-medium">{module.title}</TableCell>
                                    <TableCell className="text-muted-foreground max-w-sm truncate">{module.description}</TableCell>
                                    <TableCell className="text-right font-mono flex items-center justify-end">
                                      {module.pointsReward.toFixed(2)}
                                      <VsdLogo onClick={() => setIsVsdModalOpen(true)} className="h-6 w-6 ml-1" />
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <Users className="h-4 w-4 text-muted-foreground"/>
                                            <span>{module.completedBy?.length || 0}</span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
                 {!loading && modules?.length === 0 && (
                    <p className="p-6 text-center text-muted-foreground">No learning modules created yet.</p>
                )}
            </CardContent>
        </Card>
        </>
    );
}
