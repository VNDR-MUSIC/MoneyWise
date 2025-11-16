'use client';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home, List, CircleCheck, BrainCircuit, BookMarked, QrCode, Scan } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useFeatureFlags } from '@/firebase/feature-flag-provider';

export default function SidebarNav() {
  const pathname = usePathname();
  const { flags, loading } = useFeatureFlags();

  const menuItems = [
    { href: '/dashboard/student', label: 'Overview', icon: Home, flag: true },
    { href: '/dashboard/student/transactions', label: 'Transactions', icon: List, flag: true },
    { href: '/dashboard/student/chores', label: 'Chores', icon: CircleCheck, flag: true },
    { href: '/dashboard/student/learning', label: 'Learning', icon: BookMarked, flag: true },
    { href: '/dashboard/student/advisor', label: 'AI Advisor', icon: BrainCircuit, flag: true },
    { href: '/dashboard/student/redeem', label: 'Redeem Code', icon: QrCode, flag: flags.topUpCards },
    { href: '/dashboard/student/p2p-transfer', label: 'Scan to Pay', icon: Scan, flag: flags.p2pQrTransfer },
  ];

  if (loading) {
    return (
        <div className="p-2 space-y-1">
            {[...Array(5)].map((_, i) => (
                 <div key={i} className="h-8 w-full rounded-md bg-sidebar-accent/50 animate-pulse" />
            ))}
        </div>
    )
  }

  return (
    <SidebarMenu>
        {menuItems.map((item) => (
            item.flag ? (
            <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                >
                    <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            ) : null
        ))}
    </SidebarMenu>
  );
}
