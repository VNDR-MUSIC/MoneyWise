
import Link from 'next/link';
import { PiggyBank } from 'lucide-react';

export default function PublicFooter() {
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-5">
          <div className="flex flex-col gap-2 col-span-full md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-2">
              <PiggyBank className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">MoneyWise</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Empowering financial literacy through technology.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Platform</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/use-cases" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Use Cases
              </Link>
              <Link href="/apply" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Become a Partner
              </Link>
              <Link href="/login" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Login
              </Link>
            </nav>
          </div>
           <div>
            <h4 className="font-semibold mb-3">Features</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/features/private-economies" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Private Economies
              </Link>
              <Link href="/features/sub-admin-dashboards" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Admin Dashboards
              </Link>
               <Link href="/features/interactive-learning" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Interactive Learning
              </Link>
               <Link href="/features/real-time-analytics" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Analytics
              </Link>
            </nav>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/faq" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                About Us
              </Link>
              <Link href="/faq" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                FAQ
              </Link>
              <Link href="/apply" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Contact
              </Link>
            </nav>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Legal</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary hover:underline">
                Privacy Policy
              </Link>
            </nav>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} MoneyWise Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
