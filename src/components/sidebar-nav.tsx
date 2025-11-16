'use client';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home, List, CircleCheck, BrainCircuit, BookMarked, QrCode } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const menuItems = [
  { href: '/dashboard/student', label: 'Overview', icon: Home },
  { href: '/dashboard/student/transactions', label: 'Transactions', icon: List },
  { href: '/dashboard/student/chores', label: 'Chores', icon: CircleCheck },
  { href: '/dashboard/student/learning', label: 'Learning', icon: BookMarked },
  { href: '/dashboard/student/advisor', label: 'AI Advisor', icon: BrainCircuit },
  { href: '/dashboard/student/redeem', label: 'Redeem Code', icon: QrCode },
];

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
        {menuItems.map((item) => (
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
        ))}
    </SidebarMenu>
  );
}
