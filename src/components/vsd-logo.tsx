import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

export function VsdLogo({ className, onClick }: { className?: string; onClick?: () => void; }) {
  if (onClick) {
    return (
      <Button variant="ghost" size="icon" onClick={onClick} className={cn("relative inline-block h-8 w-8", className)}>
        <Image
          src="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png"
          alt="VSD Token"
          fill
          className="dark:invert-0"
        />
      </Button>
    )
  }
  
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
