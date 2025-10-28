#!/bin/bash

# =========================
# CONFIGURATION
# =========================
FIREBASE_ALIAS="vsd-money"          # Alias for your Firebase project
PROJECT_DIR="$(pwd)"                 # Current folder
EMULATOR_PORT=5000                   # Local Hosting port
SUPERADMIN_EMAIL="support@vndrmusic.com"

# =========================
# SCRIPT START
# =========================

echo "🚀 Setting up local Firebase development environment for VSD Money Learning"

# 1️⃣ Ensure Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Install it with: npm install -g firebase-tools"
    exit 1
fi

# 2️⃣ Login to Firebase if needed
firebase login

# 3️⃣ Use the existing project
firebase use $FIREBASE_ALIAS || firebase use --add

# 4️⃣ Initialize Firebase services (Firestore, Functions, Hosting, Auth, Storage, Realtime DB, Emulators)
firebase init firestore functions hosting auth storage database emulators --project $FIREBASE_ALIAS --force

# 5️⃣ Install dependencies in functions
cd functions || { echo "functions folder not found"; exit 1; }
npm install firebase-admin firebase-functions cors express stripe
cd ..

# 6️⃣ Seed Firestore with bank tokens and superadmin
cat > functions/seed.js <<'EOF'
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();

async function seed() {
  // Bank tokens
  await db.collection("tokens").doc("bank").set({
    totalSupply: 50000000,
    inCirculation: 0,
    lastUpdated: new Date().toISOString(),
  });

  // Superadmin
  await db.collection("users").doc("support@vndrmusic.com").set({
    email: "support@vndrmusic.com",
    role: "superadmin",
    name: "VNDRA Developer",
    walletBalance: 0,
    createdAt: new Date().toISOString(),
  });

  console.log("✅ Seeded 50,000,000 VSD tokens and superadmin account");
}

seed();
EOF

node functions/seed.js

# 7️⃣ Start Firebase Emulator Suite
echo "🚀 Starting Firebase Emulator Suite (Hosting, Firestore, Functions, Auth)..."
firebase emulators:start --only hosting,firestore,functions,auth

# 8️⃣ Local website will be available at:
echo "✅ Open your browser at http://localhost:$EMULATOR_PORT to view your VSD Money Learning project locally."
