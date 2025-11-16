
'use client';

import { ArrowRight, PiggyBank, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
  } from "@/components/ui/dropdown-menu"
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';


export default function PublicHeader() {
  const pathname = usePathname();
  const features = [
    { name: "Private Economies", href: "/features/private-economies"},
    { name: "Sub-Admin Dashboards", href: "/features/sub-admin-dashboards"},
    { name: "Physical Cards & QR Codes", href: "/features/physical-cards"},
    { name: "Interactive Learning", href: "/features/interactive-learning"},
    { name: "Real-time Analytics", href: "/features/real-time-analytics"},
    { name: "AI-Powered Advisor", href: "/features/ai-powered-advisor"},
    { name: "Customizable Rewards", href: "/features/customizable-rewards"},
  ];

  const isFeaturesPage = pathname.startsWith('/features');

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <PiggyBank className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">MoneyWise</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/use-cases" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Use Cases
          </Link>
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={cn("text-sm font-medium text-muted-foreground hover:text-primary", isFeaturesPage && "text-primary")}>
                    Features <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuItem asChild>
                    <Link href="/features">All Features</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {features.map(feature => (
                    <DropdownMenuItem key={feature.name} asChild>
                        <Link href={feature.href}>{feature.name}</Link>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/roadmap" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Roadmap
          </Link>
          <Link href="/founding-members" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Founding Members
          </Link>
          <Link href="/faq" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            FAQ
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/apply">
              Become a Partner <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
