import Image from 'next/image';
import { cn } from '@/lib/utils';

export function VsdLogo({ className }: { className?: string }) {
  return (
    <div className={cn("relative inline-block h-6 w-6", className)}>
        <Image
        src="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png"
        alt="VSD Token"
        fill
        className="dark:invert-0"
        />
    </div>
  );
}
