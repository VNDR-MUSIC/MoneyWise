'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Scan, User as UserIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser } from '@/firebase';
import { VsdLogo } from '@/components/vsd-logo';


function UserQrCodePlaceholder() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            className="w-full h-full"
            fill="currentColor"
        >
            <path d="M10 10h25v25h-25z M15 15v15h15v-15z M65 10h25v25h-25z M70 15v15h15v-15z M10 65h25v25h-25z M15 70v15h15v-15z M45 10h5v5h-5z M55 10h5v5h-5z M40 20h5v5h-5z M50 20h5v5h-5z M60 20h5v5h-5z M65 30h5v5h-5z M40 35h5v5h-5z M45 45h20v5h-20z M70 45h5v15h-5z M80 45h5v5h-5z M40 50h5v5h-5z M55 55h5v5h-5z M45 60h5v5h-5z M50 65h5v5h-5-5z M60 65h5v5h-5z M40 70h5v5h-5z M65 70h20v5h-20z M50 80h5v5h-5z M85 85h5v5h-5z" />
        </svg>
    )
}

export default function P2PTransferPage() {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const { user } = useUser();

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


  return (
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
      </TabsContent>
       <TabsContent value="my-code">
        <Card>
            <CardHeader>
            <CardTitle>My VSD Code</CardTitle>
            <CardDescription>Have another user scan this code to send you VSD.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="p-4 border bg-background rounded-lg max-w-[250px] w-full">
                    <UserQrCodePlaceholder />
                </div>
                <div className="text-center">
                    <p className="font-bold text-lg">{user?.displayName || user?.email}</p>
                    <p className="text-sm text-muted-foreground">User ID: {user?.uid}</p>
                </div>
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
