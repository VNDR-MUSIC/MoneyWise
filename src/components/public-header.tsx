
import { ArrowRight, PiggyBank } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

export default function PublicHeader() {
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
          <Link href="/faq" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            FAQ
          </Link>
          <Link href="/apply" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Become a Partner
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/login">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
