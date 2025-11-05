'use client';

import { SidebarProvider, Sidebar, SidebarInset, SidebarHeader, SidebarContent, SidebarFooter } from '@/components/ui/sidebar';
import Header from '@/components/header';
import SidebarNav from '@/components/sidebar-nav';
import { Button } from '@/components/ui/button';
import { PiggyBank, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { FirebaseClientProvider, useUser, useAuth } from '@/firebase';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';


function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();
  const { signOut } = useUser();
  
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  }

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <PiggyBank className="size-8 text-sidebar-primary" />
            <h2 className="text-xl font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
              MoneyWise
            </h2>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
        <SidebarFooter className="p-4 flex-col gap-2">
           <Button variant="sidebar-outline" className="w-full justify-start gap-2">
              <Settings className="size-4" />
              <span className="group-data-[collapsible=icon]:hidden">Settings</span>
           </Button>
           <Button variant="sidebar-outline" className="w-full justify-start gap-2" onClick={handleSignOut}>
              <LogOut className="size-4" />
              <span className="group-data-[collapsible=icon]:hidden">Log Out</span>
           </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 bg-muted/30 min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </FirebaseClientProvider>
  );
}
