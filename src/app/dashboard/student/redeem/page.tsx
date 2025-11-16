'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { QrCode, Ticket, Loader2 } from 'lucide-react';
import { redeemCodeByValue } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function RedeemCodePage() {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use the QR scanner.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [toast]);

  const handleRedeem = async () => {
    if (!code) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please enter a code to redeem.',
      });
      return;
    }

    setIsLoading(true);
    const result = await redeemCodeByValue(code);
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

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Scan QR Code</CardTitle>
          <CardDescription>Use your camera to scan the QR code on your card.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-md flex items-center justify-center overflow-hidden">
            <video ref={videoRef} className="w-full aspect-video rounded-md" autoPlay muted />
          </div>
          {hasCameraPermission === false && (
             <Alert variant="destructive" className="mt-4">
              <AlertTitle>Camera Access Required</AlertTitle>
              <AlertDescription>
                Please allow camera access in your browser settings to use this feature.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Redeem Code</CardTitle>
          <CardDescription>Alternatively, enter the unique code from your card below.</CardDescription>
        </CardHeader>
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
          <Button onClick={handleRedeem} disabled={isLoading} className="w-full" size="lg">
            {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Ticket className="mr-2 h-5 w-5" />}
            Redeem Your VSD
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
