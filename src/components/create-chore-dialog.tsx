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
import { Loader2, QrCode } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from './ui/textarea';
import { createChore } from '@/app/dashboard/admin/chores/actions';

interface CreateChoreDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const formSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters.' }),
  description: z.string().optional(),
  rewardVSD: z.coerce.number().min(0, { message: 'Reward must be a positive number.' }),
});

export function CreateChoreDialog({ open, onOpenChange }: CreateChoreDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const { control, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      rewardVSD: 0,
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const result = await createChore(data);
      if (result.success) {
        toast({
          title: 'Chore Created',
          description: `The chore "${data.title}" is now available for users.`,
        });
        reset();
        onOpenChange(false);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error Creating Chore',
          description: result.error || 'An unknown error occurred.',
        });
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message || 'Could not create chore.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create New Chore</DialogTitle>
            <DialogDescription>
              Add a new task that users can complete to earn VSD tokens.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Chore Title</Label>
              <Controller name="title" control={control} render={({ field }) => <Input id="title" {...field} />} />
              {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Controller name="description" control={control} render={({ field }) => <Textarea id="description" {...field} />} />
              {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="reward">Reward (VSD)</Label>
                <Controller name="rewardVSD" control={control} render={({ field }) => <Input id="rewardVSD" type="number" step="1" {...field} />} />
                {errors.rewardVSD && <p className="text-sm text-destructive">{errors.rewardVSD.message}</p>}
            </div>
          </div>
          <DialogFooter className="justify-between sm:justify-between">
            <Button type="button" variant="outline" onClick={() => { /* TODO: Implement print QR logic */ }} disabled={isSubmitting}>
              <QrCode className="mr-2 h-4 w-4" />
              Print QR Code
            </Button>
            <div className="flex gap-2">
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Create Chore
                </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
