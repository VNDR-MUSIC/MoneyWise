
'use client';

import Link from 'next/link';
import { PiggyBank } from 'lucide-react';
import { useState } from 'react';
import { InfoModal } from './info-modal';
import Image from 'next/image';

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

export default function PublicFooter() {
  const [modalState, setModalState] = useState<{ isOpen: boolean; partnerId: 'img' | 'vsd' | null }>({
    isOpen: false,
    partnerId: null,
  });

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

          <div className="mt-10 border-t pt-8">
             <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <div className="flex items-center gap-3">
                    <p className="text-sm text-muted-foreground">A project by:</p>
                    <button onClick={() => openModal('img')} className="opacity-80 hover:opacity-100 transition-opacity">
                         <Image src="https://i.ibb.co/3wpP3F4/logo-full-256x.png" alt="Indie Media LLC Logo" width={100} height={28} />
                    </button>
                </div>
                <div className="flex items-center gap-3">
                    <p className="text-sm text-muted-foreground">Powered by:</p>
                    <button onClick={() => openModal('vsd')} className="opacity-80 hover:opacity-100 transition-opacity">
                        <Image src="https://i.ibb.co/Kpg55CcY/Adobe-Express-20250422-1254090-1.png" alt="VSD Network Logo" width={100} height={28} className="dark:invert" />
                    </button>
                </div>
            </div>
          </div>

          <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} MoneyWise Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
