'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Code, Copy, Key, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const loginWidgetCode = `<script src="https://moneywise.example.com/embed/v1/widget.js"></script>
<div class="moneywise-widget" data-widget-type="login-button" data-partner-id="YOUR_PARTNER_ID"></div>`;

const balanceWidgetCode = `<script src="https://moneywise.example.com/embed/v1/widget.js"></script>
<div class="moneywise-widget" data-widget-type="balance-display" data-partner-id="YOUR_PARTNER_ID"></div>`;


export default function AdminIntegrationsPage() {
    const { toast } = useToast();
    const [apiKey, setApiKey] = useState('********************************');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleCopy = (code: string) => {
        navigator.clipboard.writeText(code);
        toast({
            title: 'Copied to clipboard!',
            description: 'You can now paste the code into your website.',
        });
    };
    
    const handleGenerateKey = () => {
        setIsGenerating(true);
        setTimeout(() => {
            const newKey = `vsd_live_${[...Array(24)].map(() => Math.random().toString(36)[2]).join('')}`;
            setApiKey(newKey);
            setIsGenerating(false);
            toast({
                title: "New API Key Generated",
                description: "Be sure to store it securely. It will not be shown again."
            })
        }, 1500);
    }

  return (
    <div className="grid gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Website Integrations</CardTitle>
                <CardDescription>
                    Embed components directly into your own website to create a seamless experience for your users.
                </CardDescription>
            </CardHeader>
        </Card>

      <Card>
        <CardHeader>
            <CardTitle>Embeddable Login Button</CardTitle>
            <CardDescription>
                Add a "Login with MoneyWise" button to your site. This will open a popup for users to sign in and will redirect them back when complete.
            </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
            <div>
                <h3 className="font-semibold mb-2">Preview:</h3>
                <div className="p-8 border rounded-lg flex items-center justify-center bg-muted/50">
                    <Button>Login with MoneyWise</Button>
                </div>
            </div>
             <div>
                <h3 className="font-semibold mb-2">Embed Code:</h3>
                <div className="relative">
                    <pre className="bg-secondary p-4 rounded-md text-sm text-secondary-foreground overflow-x-auto">
                        <code>
                            {loginWidgetCode}
                        </code>
                    </pre>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7"
                        onClick={() => handleCopy(loginWidgetCode)}
                    >
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>User Balance Widget</CardTitle>
            <CardDescription>
                Display the logged-in user's VSD balance directly on your website. The widget will only appear if the user is authenticated.
            </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
             <div>
                <h3 className="font-semibold mb-2">Preview:</h3>
                <div className="p-8 border rounded-lg flex items-center justify-center bg-muted/50">
                    <Card className="w-full max-w-xs">
                        <CardHeader>
                            <CardDescription>Your VSD Balance</CardDescription>
                            <CardTitle>1,250.75 VSD</CardTitle>
                        </CardHeader>
                    </Card>
                </div>
            </div>
             <div>
                <h3 className="font-semibold mb-2">Embed Code:</h3>
                <div className="relative">
                    <pre className="bg-secondary p-4 rounded-md text-sm text-secondary-foreground overflow-x-auto">
                        <code>
                            {balanceWidgetCode}
                        </code>
                    </pre>
                     <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7"
                        onClick={() => handleCopy(balanceWidgetCode)}
                    >
                        <Copy className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>API Access</CardTitle>
            <CardDescription>
                Use your private API key to interact with the MoneyWise system for more advanced, custom integrations. Keep your key secure.
            </CardDescription>
        </CardHeader>
        <CardContent>
             <div className="flex items-center gap-2">
                <Key className="h-4 w-4 text-muted-foreground"/>
                <Input readOnly value={apiKey} className="font-mono text-sm" />
                <Button variant="outline" size="icon" onClick={() => handleCopy(apiKey)}>
                    <Copy className="h-4 w-4" />
                </Button>
            </div>
        </CardContent>
        <CardFooter>
            <Button variant="secondary" onClick={handleGenerateKey} disabled={isGenerating}>
                {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                {isGenerating ? 'Generating...' : 'Generate New Key'}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
