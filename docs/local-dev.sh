#!/bin/bash
set -e

# -----------------------------
# Configuration
# -----------------------------
PROJECT_ID="vsdnetwork-215206"
SUPERADMIN_EMAIL="support@vndrmusic.com"
ROOT_DIR=$(pwd)
FUNCTIONS_DIR="$ROOT_DIR/functions"
PUBLIC_DIR="$ROOT_DIR/public"
FIREBASE_JSON="$ROOT_DIR/firebase.json"

log() { echo -e "\n$1\n"; }

# -----------------------------
# 1. Install Firebase CLI if missing
# -----------------------------
if ! command -v firebase &> /dev/null; then
    log "⚡ Installing Firebase CLI..."
    npm install -g firebase-tools
fi

# -----------------------------
# 2. Firebase login
# -----------------------------
log "⚡ Logging into Firebase..."
firebase login --no-localhost || log "⚠ Login may require browser interaction"

# -----------------------------
# 3. Initialize Firebase project if missing
# -----------------------------
if [ ! -f "$FIREBASE_JSON" ]; then
    log "⚡ Initializing Firebase project..."
    firebase init firestore,functions,hosting,auth --project $PROJECT_ID --force
fi

# -----------------------------
# 4. Ensure folders exist
# -----------------------------
[ -d "$FUNCTIONS_DIR" ] || mkdir "$FUNCTIONS_DIR"
[ -d "$PUBLIC_DIR" ] || mkdir "$PUBLIC_DIR"

# -----------------------------
# 5. Ensure functions/index.js exists
# -----------------------------
INDEX_JS="$FUNCTIONS_DIR/index.js"
if [ ! -f "$INDEX_JS" ]; then
    log "⚡ Creating default functions/index.js..."
    cat > "$INDEX_JS" <<'JS'
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.helloWorld = functions.https.onRequest((req, res) => {
  res.send("Hello from VSD Money Functions!");
});
JS
fi

# -----------------------------
# 6. Install backend dependencies
# -----------------------------
if [ ! -f "$FUNCTIONS_DIR/package.json" ]; then
    log "⚡ Setting up functions dependencies..."
    cd "$FUNCTIONS_DIR"
    npm init -y
    npm install firebase-admin firebase-functions stripe
    cd "$ROOT_DIR"
fi

# -----------------------------
# 7. Seed superadmin and sample users
# -----------------------------
log "⚡ Seeding users..."
cat > "$FUNCTIONS_DIR/seed_users.js" <<'JS'
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();
const users = [
  {email:"support@vndrmusic.com",role:"superadmin",walletBalance:50000000},
  {email:"parent1@test.com",role:"parent",walletBalance:0},
  {email:"student1@test.com",role:"student",walletBalance:0}
];
(async function seed(){
  for(const u of users) await db.collection('users').doc(u.email).set({...u, createdAt:new Date().toISOString()});
  console.log("✅ Users seeded");
})();
JS
node "$FUNCTIONS_DIR/seed_users.js" || log "⚠ Failed to seed users"

# -----------------------------
# 8. Seed sample transactions
# -----------------------------
log "⚡ Seeding transactions..."
cat > "$FUNCTIONS_DIR/seed_transactions.js" <<'JS'
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();
const txs = [
  {from:"parent1@test.com",to:"student1@test.com",type:"chore",amount:50,description:"Mowed lawn"},
  {from:"parent1@test.com",to:"student1@test.com",type:"payroll",amount:100,description:"Weekly allowance"}
];
(async function seedTxs(){
  for(const tx of txs){
    await db.collection('transactions').add({...tx,createdAt:new Date().toISOString()});
    const uRef=db.collection("users").doc(tx.to);
    const snap=await uRef.get();
    if(snap.exists) await uRef.update({walletBalance:(snap.data().walletBalance||0)+tx.amount});
  }
  console.log("✅ Transactions seeded");
})();
JS
node "$FUNCTIONS_DIR/seed_transactions.js" || log "⚠ Failed to seed transactions"

# -----------------------------
# 9. Start Firebase emulators with auto-restart
# -----------------------------
log "🚀 Starting Firebase Emulator Suite..."
while true; do
    firebase emulators:start --only firestore,functions,hosting,auth || log "⚠ Emulator crashed, restarting in 5s..."
    sleep 5
done
