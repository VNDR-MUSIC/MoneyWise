
'use client';

import { PiggyBank } from 'lucide-react';
import { cn } from '@/lib/utils';
import { VsdLogo } from './vsd-logo';

function QrCodePlaceholder() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      className="h-16 w-16"
      fill="url(#light-copper-gradient)"
    >
      <defs>
        <linearGradient id="light-copper-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#fde047' }} />
          <stop offset="100%" style={{ stopColor: '#f59e0b' }} />
        </linearGradient>
      </defs>
      <path d="M10 10h25v25h-25z M15 15v15h15v-15z M65 10h25v25h-25z M70 15v15h15v-15z M10 65h25v25h-25z M15 70v15h15v-15z M45 10h5v5h-5z M55 10h5v5h-5z M40 20h5v5h-5z M50 20h5v5h-5z M60 20h5v5h-5z M65 30h5v5h-5z M40 35h5v5h-5z M45 45h20v5h-20z M70 45h5v15h-5z M80 45h5v5h-5z M40 50h5v5h-5z M55 55h5v5h-5z M45 60h5v5h-5z M50 65h5v5h-5-5z M60 65h5v5h-5z M40 70h5v5h-5z M65 70h20v5h-20z M50 80h5v5h-5z M85 85h5v5h-5z" />
    </svg>
  );
}

const CopperText = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <span
        className={cn(
            'bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent',
            className
        )}
    >
        {children}
    </span>
);

export function PhysicalCardMockup({ className }: { className?: string }) {
  return (
    <div className="group [perspective:1000px]">
        <div
        className={cn(
            'relative aspect-[85.6/53.98] w-full max-w-xs rounded-xl p-5 shadow-2xl transition-transform duration-500 [transform-style:preserve-3d] group-hover:-rotate-y-6 group-hover:-rotate-x-1',
            'bg-gradient-to-br from-gray-900 to-black overflow-hidden',
            className
        )}
        >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre-v2.png')] opacity-10"></div>
             <div className="absolute -top-1/2 left-0 w-full h-full bg-white/10 opacity-30 blur-2xl transform -rotate-45 -translate-x-1/2 group-hover:-translate-x-1/4 transition-transform duration-500 ease-in-out"></div>


            <div className="relative z-10 flex h-full flex-col justify-between">
                {/* Header */}
                <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <PiggyBank className="h-7 w-7 text-amber-500/50" />
                    <span className="text-lg font-bold">
                        <CopperText>MoneyWise</CopperText>
                    </span>
                </div>
                <VsdLogo className="h-8 w-8" />
                </div>

                {/* Main Content */}
                <div className="flex items-end justify-between">
                    <div className="space-y-4">
                        <p className="font-mono text-sm tracking-widest opacity-70">
                            <CopperText>VSD-XXXX-XXXX-1234</CopperText>
                        </p>
                        <p className="text-4xl font-bold">
                            <CopperText>100.00 <span className="text-2xl font-semibold opacity-70">VSD</span></CopperText>
                        </p>
                    </div>
                    <div className="flex flex-col items-center">
                        <QrCodePlaceholder />
                        <p className="text-xs opacity-60 mt-1">
                            <CopperText>Scan to Redeem</CopperText>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}

