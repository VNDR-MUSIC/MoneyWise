'use client';

import { useState, useMemo, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { QrScanner } from '@zxing/react-qr-scanner';
import { QRCode } from 'react-qrcode-logo';
import { TransferDialog } from '@/components/transfer-dialog';
import type { User } from '@/lib/types';
import { collection } from 'firebase/firestore';
import { VsdLogo } from '@/components/vsd-logo';

export default function P2PTransferPage() {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const [scannedUserId, setScannedUserId] = useState<string | null>(null);
  const [isTransferDialogOpen, setIsTransferDialogOpen] = useState(false);
  
  const usersCollection = useMemo(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  const { data: allUsers } = useCollection<User>(usersCollection);

  const scannedUser = useMemo(() => {
    if (!scannedUserId || !allUsers) return null;
    return allUsers.find(u => u.uid === scannedUserId) || null;
  }, [scannedUserId, allUsers]);

  const handleScanResult = (result: any) => {
    if (result) {
      const scannedId = result.getText();
      // Basic validation
      if (scannedId && typeof scannedId === 'string' && scannedId.length > 5) {
         if (scannedId === user?.uid) {
            toast({ variant: 'destructive', title: 'Cannot Scan Own Code', description: 'You cannot initiate a transfer to yourself.' });
            return;
        }
        setScannedUserId(scannedId);
        setIsTransferDialogOpen(true);
      } else {
        toast({ variant: 'destructive', title: 'Invalid QR Code', description: 'This does not seem to be a valid user QR code.' });
      }
    }
  };

  const onDialogClose = useCallback(() => {
    setIsTransferDialogOpen(false);
    setScannedUserId(null); // Reset after dialog closes
  }, []);

  return (
    <>
    {user && scannedUser && (
      <TransferDialog 
        open={isTransferDialogOpen} 
        onOpenChange={onDialogClose}
        user={user}
        // Prefill recipient data
        initialData={{
          recipientEmail: scannedUser.email,
          recipientName: scannedUser.name || '',
        }}
      />
    )}
     <Tabs defaultValue="scan" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="scan">Scan to Pay</TabsTrigger>
        <TabsTrigger value="my-code">My Code</TabsTrigger>
      </TabsList>
      <TabsContent value="scan">
        <Card>
            <CardHeader>
            <CardTitle>Scan to Pay</CardTitle>
            <CardDescription>Use your camera to scan another user's QR code to send them VSD.</CardDescription>
            </CardHeader>
            <CardContent>
            <div className="aspect-video bg-muted rounded-md flex items-center justify-center overflow-hidden">
                <QrScanner
                    onResult={handleScanResult}
                    onError={(error) => {
                         if (error.name === 'NotAllowedError') {
                            toast({
                                variant: 'destructive',
                                title: 'Camera Access Denied',
                                description: 'Please enable camera permissions in your browser settings to use the QR scanner.',
                            });
                         }
                    }}
                    containerStyle={{ width: '100%', height: '100%' }}
                    videoStyle={{ objectFit: 'cover' }}
                />
            </div>
            </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="my-code">
        <Card>
            <CardHeader>
            <CardTitle>My VSD Code</CardTitle>
            <CardDescription>Have another user scan this code to send you VSD.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="p-4 border bg-background rounded-lg">
                    {user?.uid ? (
                        <QRCode 
                            value={user.uid} 
                            size={220}
                            logoImage="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png"
                            logoWidth={60}
                            logoHeight={60}
                            removeQrCodeBehindLogo={true}
                            qrStyle="dots"
                            eyeRadius={5}
                         />
                    ) : (
                        <div className="w-[220px] h-[220px] bg-muted animate-pulse" />
                    )}
                </div>
                <div className="text-center">
                    <p className="font-bold text-lg">{user?.displayName || user?.email}</p>
                    <p className="text-sm text-muted-foreground">User ID: {user?.uid}</p>
                </div>
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
    </>
  );
}
