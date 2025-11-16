'use client';

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { useUser, useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { Partner, User } from '@/lib/types';

type FeatureFlags = {
  topUpCards?: boolean;
  choreQrCodes?: boolean;
  p2pQrTransfer?: boolean;
};

type FeatureFlagContextType = {
  flags: FeatureFlags;
  loading: boolean;
};

const FeatureFlagContext = createContext<FeatureFlagContextType>({
  flags: {},
  loading: true,
});

export function FeatureFlagProvider({ children }: { children: ReactNode }) {
  const { user: authUser, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const [flags, setFlags] = useState<FeatureFlags>({});
  const [loading, setLoading] = useState(true);

  const userDocRef = useMemo(() => {
    if (!firestore || !authUser) return null;
    return doc(firestore, 'users', authUser.uid);
  }, [firestore, authUser]);
  const { data: user, loading: userLoading } = useDoc<User>(userDocRef);

  const partnerDocRef = useMemo(() => {
    if (!firestore || !user?.partnerId) return null;
    return doc(firestore, 'partners', user.partnerId);
  }, [firestore, user?.partnerId]);
  const { data: partner, loading: partnerLoading } = useDoc<Partner>(partnerDocRef);

  useEffect(() => {
    const allLoading = authLoading || userLoading || partnerLoading;
    setLoading(allLoading);

    if (!allLoading) {
      if (partner?.featureFlags) {
        setFlags(partner.featureFlags);
      } else {
        // Default flags if partner or flags are not set
        setFlags({
          topUpCards: true,
          choreQrCodes: true,
          p2pQrTransfer: true,
        });
      }
    }
  }, [authLoading, userLoading, partnerLoading, partner]);

  return (
    <FeatureFlagContext.Provider value={{ flags, loading }}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

export const useFeatureFlags = () => useContext(FeatureFlagContext);
