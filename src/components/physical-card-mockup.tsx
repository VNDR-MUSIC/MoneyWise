
'use client';

import { PiggyBank } from 'lucide-react';
import { cn } from '@/lib/utils';
import { VsdLogo } from './vsd-logo';

function QrCodePlaceholder() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            className="w-16 h-16"
            fill="white"
        >
            <path d="M10 10h25v25h-25z M15 15v15h15v-15z M65 10h25v25h-25z M70 15v15h15v-15z M10 65h25v25h-25z M15 70v15h15v-15z M45 10h5v5h-5z M55 10h5v5h-5z M40 20h5v5h-5z M50 20h5v5h-5z M60 20h5v5h-5z M65 30h5v5h-5z M40 35h5v5h-5z M45 45h20v5h-20z M70 45h5v15h-5z M80 45h5v5h-5z M40 50h5v5h-5z M55 55h5v5h-5z M45 60h5v5h-5z M50 65h5v5h-5-5z M60 65h5v5h-5z M40 70h5v5h-5z M65 70h20v5h-20z M50 80h5v5h-5z M85 85h5v5h-5z" />
        </svg>
    )
}

export function PhysicalCardMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative aspect-[85.6/53.98] w-full max-w-xs rounded-xl p-5 text-white shadow-2xl transition-transform duration-500 hover:rotate-3 hover:scale-105',
        'bg-gradient-to-br from-primary via-primary/80 to-blue-900',
        className
      )}
    >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre-v2.png')] opacity-5"></div>

      <div className="relative z-10 flex h-full flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PiggyBank className="h-7 w-7" />
            <span className="text-lg font-bold">MoneyWise</span>
          </div>
          <VsdLogo className="h-8 w-8" />
        </div>

        {/* Main Content */}
        <div className="flex items-end justify-between">
            <div className="space-y-4">
                <p className="font-mono text-sm tracking-widest opacity-80">VSD-XXXX-XXXX-1234</p>
                <p className="text-4xl font-bold">100.00 <span className="text-2xl font-semibold opacity-80">VSD</span></p>
            </div>
            <div className="flex flex-col items-center">
                <QrCodePlaceholder />
                <p className="text-xs opacity-70 mt-1">Scan to Redeem</p>
            </div>
        </div>
      </div>
    </div>
  );
}
