import Image from 'next/image';
import { cn } from '@/lib/utils';

export function VsdLogo({ className }: { className?: string }) {
  return (
    <Image
      src="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png"
      alt="VSD Token"
      width={24}
      height={24}
      className={cn("inline-block dark:invert", className)}
    />
  );
}
