#!/bin/bash

# =========================
# CONFIGURATION
# =========================
PROJECT_ID="vsd-money-learning"                 # Firebase project ID
PROJECT_NAME="VSD Money Learning"              # Firebase display name
SUPERADMIN_EMAIL="support@vndrmusic.com"       # Superadmin email
BRANCH_NAME="develop"                           # Git branch for repo push

# =========================
# SCRIPT START
# =========================

echo "🚀 Starting Firebase project setup for $PROJECT_NAME..."

# 1️⃣ Login to Firebase
firebase login

# 2️⃣ Create new Firebase project
firebase projects:create $PROJECT_ID --display-name "$PROJECT_NAME"

# 3️⃣ Initialize Firebase project locally
firebase init firestore functions hosting storage database auth emulators

# 4️⃣ Install Node dependencies for Functions
cd functions || exit
npm init -y
npm install firebase-admin firebase-functions cors express stripe

# 5️⃣ Seed Firestore with bank tokens and superadmin
cat > seed.js <<'EOF'
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();

async function seed() {
  // Tokens
  await db.collection("tokens").doc("bank").set({
    totalSupply: 50000000,
    inCirculation: 0,
    lastUpdated: new Date().toISOString(),
  });

  // SuperAdmin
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

node seed.js
cd ..

# 6️⃣ Deploy all services
firebase deploy --only firestore,functions,hosting

# 7️⃣ Initialize Git if needed and create dev branch
if [ ! -d ".git" ]; then
    git init
fi

git add .
git commit -m "Initial Firebase backend setup with seed data"

if git show-ref --verify --quiet refs/heads/$BRANCH_NAME; then
    git checkout $BRANCH_NAME
else
    git checkout -b $BRANCH_NAME
fi

echo "✅ Firebase setup complete. Project: $PROJECT_NAME"
