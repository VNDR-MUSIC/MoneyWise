'use client';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home, List, CircleCheck, BrainCircuit } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const menuItems = [
  { href: '/dashboard/student', label: 'Overview', icon: Home },
  { href: '/dashboard/student/transactions', label: 'Transactions', icon: List },
  { href: '/dashboard/student/chores', label: 'Chores', icon: CircleCheck },
  { href: '/dashboard/student/advisor', label: 'AI Advisor', icon: BrainCircuit },
];

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
        {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                    asChild
                    isActive={item.href === '/dashboard/student' ? pathname === item.href : pathname.startsWith(item.href)}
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
