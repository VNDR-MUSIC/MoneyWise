'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Ticket, Loader2, CameraOff } from 'lucide-react';
import { redeemCodeByValue } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Html5QrcodeScanner, Html5QrcodeScanType } from 'html5-qrcode';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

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


export default function RedeemCodePage() {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleRedeem = async (codeToRedeem: string) => {
    if (!codeToRedeem) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a code to redeem.',
      });
      return;
    }

    setIsLoading(true);
    const result = await redeemCodeByValue(codeToRedeem);
    if (result.success) {
      toast({
        title: 'Success!',
        description: `You have successfully redeemed ${result.value} VSD!`,
      });
      setCode('');
    } else {
      toast({
        variant: 'destructive',
        title: 'Redemption Failed',
        description: result.error,
      });
    }
    setIsLoading(false);
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleRedeem(code);
  }

  const handleScanResult = (decodedText: string) => {
    if (decodedText) {
      setCode(decodedText);
      handleRedeem(decodedText);
    }
  };
  
  const handleScanError = (errorMessage: string) => {
    // Can be ignored. This fires when no QR code is found.
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Scan QR Code</CardTitle>
          <CardDescription>Use your camera to scan the QR code on your card.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted rounded-md flex items-center justify-center overflow-hidden">
             <QrScanner onResult={handleScanResult} onError={handleScanError} />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Redeem Code</CardTitle>
          <CardDescription>Alternatively, enter the unique code from your card below.</CardDescription>
        </CardHeader>
        <form onSubmit={handleFormSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="code-input" className="text-sm font-medium">
              VSD Code
            </label>
            <Input
              id="code-input"
              placeholder="Enter your code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="text-lg"
            />
          </div>
          <Button type="submit" disabled={isLoading} className="w-full" size="lg">
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Ticket className="mr-2 h-5 w-5" />}
            Redeem Your VSD
          </Button>
        </CardContent>
        </form>
      </Card>
    </div>
  );
}
