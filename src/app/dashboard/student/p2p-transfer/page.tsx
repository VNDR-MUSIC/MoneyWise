'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { QRCode } from 'react-qrcode-logo';
import { TransferDialog } from '@/components/transfer-dialog';
import type { User } from '@/lib/types';
import { collection } from 'firebase/firestore';
import { Html5QrcodeScanner, Html5QrcodeScanType } from 'html5-qrcode';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CameraOff } from 'lucide-react';


function QrScanner({ onResult, onError }: { onResult: (decodedText: string, decodedResult: any) => void, onError: (errorMessage: string) => void }) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      'qr-reader',
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA]
      },
      false // verbose
    );

    const checkCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop());
        setHasPermission(true);
      } catch (err) {
        setHasPermission(false);
      }
    };
    checkCameraPermission();

    scanner.render(onResult, onError);

    return () => {
      scanner.clear().catch(error => {
        console.error("Failed to clear html5-qrcode-scanner.", error);
      });
    };
  }, [onResult, onError]);

  return (
    <div className="aspect-video w-full">
      <div id="qr-reader" />
      {hasPermission === false && (
        <Alert variant="destructive" className="mt-4">
          <CameraOff className="h-4 w-4" />
          <AlertTitle>Camera Permission Denied</AlertTitle>
          <AlertDescription>
            Camera access is required to scan QR codes. Please enable it in your browser settings.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}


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

  const handleScanResult = useCallback((decodedText: string) => {
      if (decodedText && typeof decodedText === 'string' && decodedText.length > 5) {
         if (decodedText === user?.uid) {
            toast({ variant: 'destructive', title: 'Cannot Scan Own Code', description: 'You cannot initiate a transfer to yourself.' });
            return;
        }
        setScannedUserId(decodedText);
        setIsTransferDialogOpen(true);
      } else {
        toast({ variant: 'destructive', title: 'Invalid QR Code', description: 'This does not seem to be a valid user QR code.' });
      }
  }, [user?.uid, toast]);

  const handleScanError = useCallback((errorMessage: string) => {
    // console.error(`QR Scanner Error: ${errorMessage}`);
  }, []);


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
              <div className="bg-muted rounded-md flex items-center justify-center overflow-hidden">
                <QrScanner onResult={handleScanResult} onError={handleScanError} />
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
