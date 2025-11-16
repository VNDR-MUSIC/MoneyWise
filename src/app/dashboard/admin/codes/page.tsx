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
import { useFirestore, useCollection, useUser } from "@/firebase";
import { collection, query, orderBy, where } from "firebase/firestore";
import type { RedeemableCode } from "@/lib/types";
import { useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Copy, Loader2, PlusCircle, QrCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from 'zod';
import { createRedeemableCode } from "./actions";
import { QRCode } from "react-qrcode-logo";


function CodesSkeleton() {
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

const formSchema = z.object({
    value: z.coerce.number().positive({ message: 'Value must be a positive number.' }),
});

export default function AdminCodesPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const codesQuery = useMemo(() => {
        if (!firestore || !user) return null;
        return query(
            collection(firestore, 'redeemableCodes'), 
            where('partnerId', '==', user.uid),
            orderBy('createdAt', 'desc')
        );
    }, [firestore, user]);

    const { data: codes, loading } = useCollection<RedeemableCode>(codesQuery);

    const { control, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { value: 10 },
    });

    const handleCopy = (code: string) => {
        navigator.clipboard.writeText(code);
        toast({
            title: 'Code Copied!',
            description: `Code ${code} has been copied to your clipboard.`,
        });
    };

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        setIsSubmitting(true);
        const result = await createRedeemableCode(data);
        if (result.success) {
            toast({
                title: 'Code Created',
                description: `New code with value ${data.value} VSD has been created.`,
            });
            reset({ value: data.value });
        } else {
            toast({
                variant: 'destructive',
                title: 'Error Creating Code',
                description: result.error || 'An unknown error occurred.',
            });
        }
        setIsSubmitting(false);
    };
    
    return (
        <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Redeemable Codes</CardTitle>
                <CardDescription>
                    History of all generated VSD codes.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? <CodesSkeleton /> : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Code</TableHead>
                                <TableHead className="text-right">Value (VSD)</TableHead>
                                <TableHead className="text-center">Status</TableHead>
                                <TableHead>Redeemed By</TableHead>
                                <TableHead>Created At</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {codes?.map((code) => (
                                <TableRow key={code.id}>
                                    <TableCell className="font-mono">
                                        <div className="flex items-center gap-2">
                                            <span>{code.code}</span>
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleCopy(code.code)}>
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-mono">{code.value.toFixed(2)}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={code.status === 'active' ? 'secondary' : 'default'}>
                                            {code.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground truncate max-w-[100px]">{code.redeemedBy || 'N/A'}</TableCell>
                                    <TableCell>{new Date(code.createdAt).toLocaleDateString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
                 {!loading && codes?.length === 0 && (
                    <p className="p-6 text-center text-muted-foreground">No codes generated yet.</p>
                )}
            </CardContent>
        </Card>
        </div>
        <div>
             <Card>
                <CardHeader>
                    <CardTitle>Generate New Code</CardTitle>
                    <CardDescription>Create a new single-use code that can be redeemed by a user.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="value">VSD Value</Label>
                            <Controller name="value" control={control} render={({ field }) => <Input id="value" type="number" step="1" {...field} />} />
                            {errors.value && <p className="text-sm text-destructive">{errors.value.message}</p>}
                        </div>
                         <Button type="submit" disabled={isSubmitting} className="w-full">
                            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
                            Generate Code
                        </Button>
                    </form>
                </CardContent>
             </Card>
        </div>
        </div>
    );
}