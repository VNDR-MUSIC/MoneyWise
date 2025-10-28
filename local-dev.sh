#!/bin/bash
set -e

log() { echo -e "\n$1\n"; }

log "🚀 Starting VSD Money Local Dev Setup..."

# Check Firebase CLI
if ! command -v firebase &> /dev/null; then
    log "⚠ Firebase CLI not found. Installing..."
    npm install -g firebase-tools
fi

# Initialize Firebase if missing
if [ ! -f "firebase.json" ]; then
    log "⚡ Initializing Firebase project in this folder..."
    firebase init --project vsdnetwork-215206 --force || log "⚠ Firebase init failed"
fi

# Create functions folder if missing
if [ ! -d "functions" ]; then
    log "⚡ Creating functions folder..."
    mkdir functions
    cd functions
    npm init -y
    npm install firebase-admin firebase-functions stripe
    cd ..
fi

# Sample users
log "⚡ Creating sample users..."
cat > functions/sample_users.js <<'JS'
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();
const users = [
  {email: "support@vndrmusic.com", role: "superadmin", walletBalance: 50000000},
  {email: "parent1@test.com", role: "parent", walletBalance: 0},
  {email: "student1@test.com", role: "student", walletBalance: 0}
];
users.forEach(async u => await db.collection('users').doc(u.email).set({...u, createdAt: new Date().toISOString()}));
console.log("✅ Sample users created");
JS
node functions/sample_users.js || log "⚠ Failed to create sample users"

# Sample transactions
log "⚡ Creating sample transactions..."
cat > functions/sample_transactions.js <<'JS'
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();
const txs = [
  {from:"parent1@test.com",to:"student1@test.com",type:"chore",amount:50,description:"Mowed lawn"},
  {from:"parent1@test.com",to:"student1@test.com",type:"payroll",amount:100,description:"Weekly allowance"}
];
txs.forEach(async tx => {
  await db.collection('transactions').add({...tx, createdAt:new Date().toISOString()});
  const uRef = db.collection("users").doc(tx.to);
  const snap = await uRef.get();
  if(snap.exists){ await uRef.update({walletBalance:(snap.data().walletBalance||0)+tx.amount}); }
});
console.log("✅ Sample transactions created");
JS
node functions/sample_transactions.js || log "⚠ Failed to create sample transactions"

# Start Firebase Emulator Suite
log "🚀 Starting Firebase Emulator Suite..."
firebase emulators:start --only firestore,functions,hosting,auth
