'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  logoSrc: string;
  description: string;
  siteUrl: string;
}

export function InfoModal({ isOpen, onClose, title, logoSrc, description, siteUrl }: InfoModalProps) {

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex justify-center mb-4">
             <Image src={logoSrc} alt={`${title} Logo`} width={150} height={42} className={title.includes('VSD') ? 'dark:invert' : ''} />
          </div>
          <DialogTitle className="text-center text-2xl">{title}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <p className="text-center text-muted-foreground">{description}</p>
        </div>
        <DialogFooter className="sm:justify-center flex-col-reverse sm:flex-row gap-2">
           <Button type="button" variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button asChild>
            <a href={siteUrl} target="_blank" rel="noopener noreferrer">
              Visit Website <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
