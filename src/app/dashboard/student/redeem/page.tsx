'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Ticket, Loader2 } from 'lucide-react';
import { redeemCodeByValue } from './actions';
import { useToast } from '@/hooks/use-toast';
import { QrScanner } from '@zxing/react-qr-scanner';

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

  const handleScanResult = (result: any) => {
    if (result) {
      const scannedCode = result.getText();
      if (scannedCode) {
        setCode(scannedCode);
        handleRedeem(scannedCode);
      }
    }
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
