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
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { moveFunds } from '@/app/dashboard/student/savings/actions';

interface SavingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User;
}

const formSchema = z.object({
  amount: z.coerce.number().positive({ message: 'Amount must be positive.' }),
  direction: z.enum(['toSavings', 'fromSavings']),
});

export function SavingsDialog({ open, onOpenChange, user }: SavingsDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
      direction: 'toSavings' as const,
    },
  });

  const direction = watch('direction');
  const maxAmount = direction === 'toSavings' ? user.balances.spending : user.balances.savings;

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    if (!user) return;
    if (data.amount > maxAmount) {
        toast({
            variant: "destructive",
            title: "Insufficient Balance",
            description: "You cannot move more than your available balance.",
        });
        return;
    }

    setIsSubmitting(true);
    
    const result = await moveFunds(data);

    if (result.success) {
        toast({
            title: 'Funds Moved Successfully',
            description: `You moved ${data.amount.toFixed(2)} VSD.`,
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
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Move Funds</DialogTitle>
            <DialogDescription>
              Transfer funds between your Spending and Savings accounts.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Controller
                name="direction"
                control={control}
                render={({ field }) => (
                    <RadioGroup 
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-2 gap-4"
                    >
                        <Label
                            htmlFor="toSavings"
                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                        >
                            <RadioGroupItem value="toSavings" id="toSavings" className="sr-only" />
                            From Spending to Savings
                        </Label>
                        <Label
                            htmlFor="fromSavings"
                            className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                        >
                             <RadioGroupItem value="fromSavings" id="fromSavings" className="sr-only" />
                            From Savings to Spending
                        </Label>
                    </RadioGroup>
                )}
            />
            
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (VSD)</Label>
              <Controller
                name="amount"
                control={control}
                render={({ field }) => (
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    {...field}
                  />
                )}
              />
              {errors.amount && <p className="text-sm text-destructive">{errors.amount.message}</p>}
            </div>
            <div className="text-sm text-muted-foreground text-right col-span-4">
                Available to move: {maxAmount.toFixed(2)} VSD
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
              Move Funds
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
