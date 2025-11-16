'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@/lib/types';
import { transferVSD } from '@/app/dashboard/student/transfers/actions';

interface TransferDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User;
  initialData?: {
    recipientEmail: string;
    recipientName?: string;
  };
}

const formSchema = z.object({
  recipientEmail: z.string().email({ message: 'Please enter a valid email.' }),
  amount: z.coerce.number().positive({ message: 'Amount must be positive.' }),
  memo: z.string().optional(),
});

export function TransferDialog({ open, onOpenChange, user, initialData }: TransferDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      recipientEmail: '',
      amount: 0,
      memo: '',
    },
  });
  
  useEffect(() => {
    if(initialData) {
        reset({
            recipientEmail: initialData.recipientEmail,
            amount: 0,
            memo: '',
        });
    } else {
        reset({
            recipientEmail: '',
            amount: 0,
            memo: '',
        });
    }
  }, [initialData, reset, open]);


  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    if (!user) return;
    if (data.amount > (user.balances?.spending ?? 0)) {
        toast({
            variant: "destructive",
            title: "Insufficient Balance",
            description: "You cannot send more than your current spending balance.",
        });
        return;
    }
    if (data.recipientEmail === user.email) {
        toast({
            variant: "destructive",
            title: "Invalid Recipient",
            description: "You cannot send VSD to yourself.",
        });
        return;
    }

    setIsSubmitting(true);
    
    const result = await transferVSD(data);

    if (result.success) {
        toast({
            title: 'Transfer Successful',
            description: `You sent ${data.amount} VSD to ${initialData?.recipientName || data.recipientEmail}.`,
        });
        reset();
        onOpenChange(false);
    } else {
         toast({
            variant: 'destructive',
            title: 'Transfer Failed',
            description: result.error || 'An unknown error occurred.',
        });
    }

    setIsSubmitting(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Send VSD</DialogTitle>
            <DialogDescription>
              Transfer VSD tokens from your spending account to another user. This transaction is final.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
                <Label htmlFor="recipientEmail">Recipient's Email</Label>
                <Controller 
                    name="recipientEmail" 
                    control={control} 
                    render={({ field }) => (
                        <Input 
                            id="recipientEmail" 
                            placeholder="friend@example.com" 
                            {...field}
                            readOnly={!!initialData?.recipientEmail}
                            className={!!initialData?.recipientEmail ? "bg-muted cursor-not-allowed" : ""}
                        />
                    )} 
                />
                {initialData?.recipientName && <p className="text-xs text-muted-foreground">Sending to: {initialData.recipientName}</p>}
                {errors.recipientEmail && <p className="text-sm text-destructive">{errors.recipientEmail.message}</p>}
            </div>
             <div className="space-y-2">
                <Label htmlFor="amount">Amount (VSD)</Label>
                <Controller name="amount" control={control} render={({ field }) => <Input id="amount" type="number" step="0.01" {...field} />} />
                {errors.amount && <p className="text-sm text-destructive">{errors.amount.message}</p>}
                <p className="text-xs text-muted-foreground">Spending Balance: {(user.balances?.spending || 0).toFixed(2)} VSD</p>
            </div>
            <div className="space-y-2">
                <Label htmlFor="memo">Memo (Optional)</Label>
                <Controller name="memo" control={control} render={({ field }) => <Input id="memo" placeholder="For lunch" {...field} />} />
                {errors.memo && <p className="text-sm text-destructive">{errors.memo.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Send VSD
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
