'use client';

import { SidebarProvider, Sidebar, SidebarInset, SidebarHeader, SidebarContent, SidebarFooter } from '@/components/ui/sidebar';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { PiggyBank, Settings, LogOut, Users, BarChart, Landmark, ClipboardList, BookMarked, Plug, Ticket, UserCheck } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';

function AdminSidebarNav() {
    const pathname = usePathname();
    const menuItems = [
      { href: '/dashboard/admin', label: 'User Management', icon: Users },
      { href: '/dashboard/admin/my-students', label: 'My Students', icon: UserCheck },
      { href: '/dashboard/admin/chores', label: 'Chores', icon: ClipboardList },
      { href: '/dashboard/admin/learning', label: 'Learning', icon: BookMarked },
      { href: '/dashboard/admin/codes', label: 'Redeemable Codes', icon: Ticket },
      { href: '/dashboard/admin/analytics', label: 'Analytics', icon: BarChart },
      { href: '/dashboard/admin/withdrawals', label: 'Withdrawals', icon: Landmark },
      { href: '/dashboard/admin/integrations', label: 'Integrations', icon: Plug },
    ];
  
    return (
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.label}>
            <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    );
  }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();
  const { signOut } = useUser();

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  }

  // Add role-based protection here in a real app
  if (loading) return null; // Or a loading spinner

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/dashboard/admin" className="flex items-center gap-2">
            <PiggyBank className="size-8 text-sidebar-primary" />
            <h2 className="text-xl font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
              Admin Panel
            </h2>
          </Link>
        </SidebarHeader>
        <SidebarContent>
            <AdminSidebarNav />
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
