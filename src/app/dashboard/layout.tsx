import { SidebarProvider, Sidebar, SidebarInset, SidebarHeader, SidebarContent, SidebarFooter } from '@/components/ui/sidebar';
import Header from '@/components/header';
import SidebarNav from '@/components/sidebar-nav';
import { Button } from '@/components/ui/button';
import { PiggyBank, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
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
             <Button variant="outline" className="w-full justify-start gap-2">
                <Settings className="size-4" />
                <span className="group-data-[collapsible=icon]:hidden">Settings</span>
             </Button>
             <Button variant="outline" className="w-full justify-start gap-2">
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
    </FirebaseClientProvider>
  );
}
