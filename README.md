# MoneyWise: Financial Literacy Platform

Welcome to MoneyWise, an all-in-one platform designed to teach financial literacy, manage rewards, and build engagement through private virtual economies. This Next.js application provides a comprehensive toolkit for schools, families, and businesses to create, manage, and scale their own financial ecosystems.

## Key Features

This platform is built with a rich set of features to provide a complete experience for both end-users and administrators:

- **Private Token Economies:** Partners can create and manage their own virtual currency (VSD) in a safe, closed-loop system.
- **Role-Based Dashboards:**
    - **Student Dashboard:** A user-centric view to track balances, complete chores, engage with learning modules, and view transaction history.
    - **Admin/Partner Dashboard:** A powerful command center to manage users, approve chores and withdrawals, create content, and view analytics.
- **Interactive Learning:** An integrated system for creating and managing educational modules with VSD token rewards.
- **Customizable Rewards Engine:** A flexible system for defining chores, tasks, and other earning opportunities.
- **AI-Powered Financial Advisor:** Personalized, data-driven advice for students to help them improve their financial habits.
- **Physical & Digital Integration:** Support for redeemable VSD top-up cards and scannable QR codes for chores and P2P transfers.
- **Comprehensive Analytics:** Real-time dashboards for partners to monitor the health of their economy and user engagement.
- **Full Knowledgebase:** A searchable resource for users and admins to find answers and guides.

## Tech Stack

- **Framework:** Next.js with App Router
- **UI:** React, TypeScript, ShadCN UI, Tailwind CSS
- **Backend & Database:** Firebase (Authentication, Firestore)
- **Generative AI:** Genkit

## Getting Started

### 1. Prerequisites

- **Node.js** (v18 or later recommended)
- **Firebase CLI:** If you don't have it installed, run `npm install -g firebase-tools`.
- **`jq`:** This command-line JSON processor is used by the development script to manage port configurations. Install it via your system's package manager (e.g., `brew install jq` on macOS, `sudo apt-get install jq` on Debian/Ubuntu).

### 2. Local Development

This repository includes a robust script to set up the entire local development environment, including the Firebase Emulator Suite.

To get started, simply run the local development script:

```bash
sh ./local-dev.sh
```

This script will automatically:
1. Find free ports for all required services (Firebase Emulators and Next.js app).
2. Install necessary `npm` dependencies for both the main app and the cloud functions.
3. Update the `firebase.json` configuration with the dynamically chosen ports.
4. Start the Firebase Emulator Suite and the Next.js development server.

Once the script is running, you can access:
- **The Web Application:** `http://localhost:9002` (or the `Hosting` port shown in the script's output).
- **The Firebase Emulator UI:** `http://localhost:4000` (or the `Emulator UI` port shown in the script's output).
