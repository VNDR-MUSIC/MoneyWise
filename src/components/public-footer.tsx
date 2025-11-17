

'use client';

import Link from 'next/link';
import { PiggyBank } from 'lucide-react';
import { useState } from 'react';
import { InfoModal } from './info-modal';
import Image from 'next/image';
import { ThemeToggle } from './theme-toggle';

export default function PublicFooter() {
  const [modalState, setModalState] = useState<{ isOpen: boolean; partnerId: 'img' | 'vsd' | null }>({
    isOpen: false,
    partnerId: null,
  });

  const partners = [
    {
      id: 'img',
      name: 'Indie Media LLC',
      logoSrc: 'https://i.ibb.co/3wpP3F4/logo-full-256x.png',
      description: 'Indie Media LLC (IMG) is a creative and technology firm specializing in building innovative digital platforms. They provide the core engineering and design expertise behind the MoneyWise application. Address: 3110 1ST AVENUE NORTH SUITE 2M PMB 1122 ST, SAINT PETERSBURG, FL 33713',
      siteUrl: 'https://indiemedia.llc',
    },
    {
      id: 'vsd',
      name: 'VSD Network',
      logoSrc: 'https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png',
      description: 'The VSD Network provides the foundational economic and educational framework for the virtual currency used in MoneyWise. Their mission is to promote financial literacy through secure, private token economies.',
      siteUrl: 'https://vsd.network',
    },
];

  const openModal = (partnerId: 'img' | 'vsd') => {
    setModalState({ isOpen: true, partnerId });
  };

  const selectedPartner = partners.find(p => p.id === modalState.partnerId);

  return (
    <>
      {selectedPartner && (
         <InfoModal
            isOpen={modalState.isOpen}
            onClose={() => setModalState({ isOpen: false, partnerId: null })}
            title={selectedPartner.name}
            logoSrc={selectedPartner.logoSrc}
            description={selectedPartner.description}
            siteUrl={selectedPartner.siteUrl}
        />
      )}
      <footer className="border-t bg-secondary/50">
        <div className="container mx-auto px-4 py-12 md:px-6">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            <div className="flex flex-col gap-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-2">
                <PiggyBank className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold">MoneyWise</span>
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs">
                A complete financial literacy platform for schools, families, and businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Features</h4>
              <nav className="flex flex-col gap-3">
                <Link href="/feature/private-economies" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Private Economies
                </Link>
                 <Link href="/feature/ai-powered-advisor" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  AI-Powered Advisor
                </Link>
                <Link href="/feature/customizable-rewards" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Customizable Rewards
                </Link>
                <Link href="/feature/physical-cards" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Physical Cards & QR
                </Link>
              </nav>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <nav className="flex flex-col gap-3">
                <Link href="/use-cases" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Use Cases
                </Link>
                 <Link href="/founding-members" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Founding Members
                </Link>
                <Link href="/roadmap" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Roadmap
                </Link>
                 <Link href="/faq" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  FAQ
                </Link>
                 <Link href="/apply" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Become a Partner
                </Link>
              </nav>
            </div>
             <div>
              <h4 className="font-semibold mb-4 text-foreground">Resources</h4>
              <nav className="flex flex-col gap-3">
                <Link href="/kb" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Knowledgebase
                </Link>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </nav>
            </div>
          </div>

          <div className="mt-12 border-t pt-8 flex flex-col items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-sm text-muted-foreground text-center md:text-left">
                <span>&copy; {new Date().getFullYear()} MoneyWise Inc. All rights reserved.</span>
                <ThemeToggle />
            </div>
             <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground">Project by</p>
                    <button onClick={() => openModal('img')} className="opacity-80 hover:opacity-100 transition-opacity">
                         <Image src="https://i.ibb.co/3wpP3F4/logo-full-256x.png" alt="Indie Media LLC Logo" width={80} height={22} />
                    </button>
                </div>
                <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground">Powered by</p>
                    <button onClick={() => openModal('vsd')} className="opacity-80 hover:opacity-100 transition-opacity">
                        <Image src="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png" alt="VSD Network Logo" width={80} height={22} />
                    </button>
                </div>
            </div>
          </div>
            <div className="mt-8 text-center text-xs text-muted-foreground/80">
              <p>A proud subsidiary of Indie Media LLC. 3110 1ST AVENUE NORTH SUITE 2M PMB 1122 ST, SAINT PETERSBURG, FL 33713</p>
            </div>
        </div>
      </footer>
    </>
  );
}
