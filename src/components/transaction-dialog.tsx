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
import { makeTransaction } from '@/app/dashboard/admin/transactions/actions';

interface TransactionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  type: 'deposit' | 'deduct';
}

const formSchema = z.object({
  amount: z.coerce.number().positive({ message: 'Amount must be positive.' }),
  description: z.string().min(3, { message: 'Description is required.' }),
});

export function TransactionDialog({ open, onOpenChange, user, type }: TransactionDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const { control, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
      description: '',
    },
  });

  useEffect(() => {
    if (open) {
      reset({ amount: 0, description: '' });
    }
  }, [open, reset]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    if (!user) return;
    setIsSubmitting(true);
    
    const result = await makeTransaction({
        userId: user.id,
        amount: type === 'deposit' ? data.amount : -data.amount,
        description: data.description,
        category: type === 'deposit' ? 'Deposit' : 'Withdrawal' // Or make this selectable
    });

    if (result.success) {
      toast({
        title: `Transaction Successful`,
        description: `Successfully ${type === 'deposit' ? 'deposited' : 'deducted'} ${data.amount} VSD for ${user.name}.`,
      });
      reset();
      onOpenChange(false);
    } else {
      toast({
        variant: 'destructive',
        title: `Transaction Failed`,
        description: result.error || 'An unknown error occurred.',
      });
    }

    setIsSubmitting(false);
  };
  
  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle className="capitalize">{type} VSD Tokens</DialogTitle>
            <DialogDescription>
              {type === 'deposit' ? 'Add' : 'Remove'} funds from {user.name}'s wallet. This will be recorded as a transaction.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (VSD)</Label>
              <Controller name="amount" control={control} render={({ field }) => <Input id="amount" type="number" step="1" {...field} />} />
              {errors.amount && <p className="text-sm text-destructive">{errors.amount.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Controller name="description" control={control} render={({ field }) => <Input id="description" {...field} />} />
              {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Confirm {type.charAt(0).toUpperCase() + type.slice(1)}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
