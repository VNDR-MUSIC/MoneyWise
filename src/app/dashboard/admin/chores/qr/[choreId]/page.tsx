'use client';

import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { Chore } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { QRCode } from 'react-qrcode-logo';
import { VsdLogo } from '@/components/vsd-logo';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

export default function ChoreQrPage({ params }: { params: { choreId: string } }) {
  const firestore = useFirestore();
  const choreRef = doc(firestore!, 'chores', params.choreId);
  const { data: chore, loading } = useDoc<Chore>(choreRef);

  const handlePrint = () => {
    window.print();
  }

  if (loading) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background gap-8 p-8">
            <Skeleton className="h-12 w-96" />
            <Skeleton className="h-[300px] w-[300px]" />
            <Skeleton className="h-16 w-64" />
        </div>
    )
  }
  
  if (!chore) {
    return <div className="flex items-center justify-center min-h-screen">Chore not found.</div>;
  }

  // Construct the full URL for the QR code
  const redeemUrl = `${window.location.origin}/dashboard/student/chores/scan?choreId=${chore.id}`;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background gap-8 p-8 print:bg-white print:gap-12">
        <h1 className="text-4xl md:text-6xl font-extrabold text-center tracking-tight">{chore.title}</h1>
        
        <div className="p-6 border-4 border-dashed bg-background rounded-2xl print:border-black print:bg-white">
            <QRCode 
                value={redeemUrl} // Use the full URL
                size={300}
                logoImage="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png"
                logoWidth={80}
                logoHeight={80}
                removeQrCodeBehindLogo={true}
                qrStyle="dots"
                eyeRadius={10}
            />
        </div>

        <div className="text-center">
            <p className="text-2xl font-bold text-muted-foreground print:text-black">Scan to complete this chore and earn:</p>
            <p className="text-6xl font-bold text-primary flex items-center justify-center gap-3 mt-2 print:text-black">
                {chore.rewardVSD}
                <VsdLogo className="h-16 w-16" />
            </p>
        </div>
        
        <div className="print:hidden">
            <Button size="lg" onClick={handlePrint}>
                <Printer className="mr-2" />
                Print Chore Poster
            </Button>
        </div>

        <style jsx global>{`
            @media print {
                body {
                    -webkit-print-color-adjust: exact;
                }
                main, header, footer, nav {
                    display: none;
                }
                .printable-content {
                    display: block;
                }
            }
        `}</style>
    </div>
  );
}
