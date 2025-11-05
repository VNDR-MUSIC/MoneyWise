import Link from 'next/link';

export default function PublicFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} MoneyWise. All rights reserved.</p>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link href="/use-cases" className="text-sm hover:underline">
            Use Cases
          </Link>
          <Link href="/faq" className="text-sm hover:underline">
            FAQ
          </Link>
          <Link href="/terms" className="text-sm hover:underline">
            Terms of Service
          </Link>
          <Link href="/privacy" className="text-sm hover-underline">
            Privacy Policy
          </Link>
          <Link href="/apply" className="text-sm hover:underline">
            Contact Us
          </Link>
        </nav>
      </div>
    </footer>
  );
}
