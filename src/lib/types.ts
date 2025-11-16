
export type User = {
  id: string; // Document ID
  uid: string; // Firebase Auth UID
  name: string;
  email: string;
  avatarUrl?: string; // Kept for potential future use if needed, but photoURL is primary
  photoURL?: string;
  role: 'student' | 'parent' | 'teacher' | 'admin' | 'superadmin' | 'partner' | 'end-user';
  partnerId?: string; // ID of the partner org
  balances: {
    spending: number;
    savings: number;
    investments: number;
  };
  badges?: string[];
  lastLogin?: string;
  streak?: number;
  status: 'active' | 'suspended';
  onboardingCompleted?: boolean;
};

export type Partner = {
    id: string; // Document ID, should match a user UID
    uid: string;
    users: string[]; // array of end-user UIDs
    totalVSDIssued: number;
    totalVSDWithdrawn: number;
    centralBankBalance: number;
    featureFlags?: {
        topUpCards?: boolean;
        choreQrCodes?: boolean;
        p2pQrTransfer?: boolean;
    }
}

export type Transaction = {
  id: string;
  fromUid: string;
  toUid: string;
  date: string; // Maintained for compatibility, prefer timestamp
  timestamp: string; // ISO string
  description: string;
  amount: number;
  type: 'deposit' | 'deduction' | 'reward' | 'withdrawal' | 'transfer' | 'interest';
  category: 'Rewards' | 'Chores' | 'Transfer' | 'Purchase' | 'Deposit' | 'Payroll' | 'Interest' | 'Withdrawal'; // For UI filtering
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  userId: string; // Maintained for compatibility
};

export type Chore = {
  id: string;
  partnerId: string;
  title: string;
  description: string;
  rewardVSD: number;
  recurring: boolean;
  status: 'active' | 'inactive' | 'pending_approval' | 'completed' | 'approved';
  userId?: string; // ID of user who completed it
  userName?: string; // Name of user who completed it
};

export type LearningModule = {
    id: string;
    title: string;
    description: string;
    pointsReward: number;
    completedBy: string[];
}

export type WithdrawalRequest = {
    id: string;
    userId: string;
    userName: string;
    amount: number;
    status: 'pending' | 'approved' | 'rejected';
    requestedAt: string; // ISO string
    reviewedAt?: string; // ISO string
    reviewerId?: string;
    notes?: string;
};

export type RedeemableCode = {
    id: string;
    code: string;
    value: number;
    status: 'active' | 'redeemed';
    partnerId: string;
    createdAt: string;
    redeemedAt?: string;
    redeemedBy?: string;
}

export type PlatformFeature = {
    icon: React.ReactNode;
    title: string;
    description: string;
    imageId: string;
    href?: string;
    link?: string;
};
