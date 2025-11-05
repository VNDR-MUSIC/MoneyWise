'use client';

import { useState } from 'react';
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
import { createWithdrawalRequest } from '@/app/dashboard/student/withdrawals/actions';

interface RequestWithdrawalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User;
}

const formSchema = z.object({
  amount: z.coerce.number().positive({ message: 'Amount must be positive.' }),
});

export function RequestWithdrawalDialog({ open, onOpenChange, user }: RequestWithdrawalDialogProps) {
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
      amount: 0,
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    if (!user) return;
    if (data.amount > user.balances.spending) {
        toast({
            variant: "destructive",
            title: "Insufficient Balance",
            description: "You cannot withdraw more than your current spending balance.",
        });
        return;
    }

    setIsSubmitting(true);
    
    const result = await createWithdrawalRequest({ amount: data.amount });

    if (result.success) {
        toast({
            title: 'Request Submitted',
            description: `Your withdrawal request for ${data.amount} VSD has been submitted for approval.`,
        });
        reset();
        onOpenChange(false);
    } else {
         toast({
            variant: 'destructive',
            title: 'Request Failed',
            description: result.error || 'An unknown error occurred.',
        });
    }

    setIsSubmitting(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Request a Withdrawal</DialogTitle>
            <DialogDescription>
              Enter the amount you wish to withdraw from your spending account. Your request will be sent to an administrator for approval.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">
                Amount (VSD)
              </Label>
              <Controller
                name="amount"
                control={control}
                render={({ field }) => (
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    className="col-span-3"
                    {...field}
                  />
                )}
              />
              {errors.amount && (
                <p className="col-span-4 text-right text-sm text-destructive">
                  {errors.amount.message}
                </p>
              )}
            </div>
            <div className="text-sm text-muted-foreground text-right col-span-4">
                Available for withdrawal: {(user.balances?.spending || 0).toFixed(2)} VSD
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Submit Request
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
