#!/bin/bash

# =========================
# CONFIGURATION
# =========================
FIREBASE_ALIAS="vsdnetwork"
PROJECT_ID="vsdnetwork-215206"
PROJECT_DIR="$(pwd)"
SUPERADMIN_EMAIL="support@vndrmusic.com"
HEARTBEAT_INTERVAL=15 # seconds
LOG_FILE="$PROJECT_DIR/local-dev.log"

# =========================
# FUNCTIONS
# =========================

log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

ensure_firebase_cli() {
    if ! command -v firebase &> /dev/null; then
        log "❌ Firebase CLI not found. Installing..."
        npm install -g firebase-tools || { log "Failed to install Firebase CLI"; exit 1; }
    else
        log "✅ Firebase CLI found"
    fi
}

link_project() {
    log "⚡ Linking to existing Firebase project..."
    firebase login || { log "❌ Firebase login failed"; exit 1; }
    firebase use --add || true
    firebase use $FIREBASE_ALIAS || { log "❌ Could not link Firebase project"; exit 1; }
}

ensure_firebase_json() {
    if [ ! -f "firebase.json" ]; then
        log "⚠ firebase.json missing. Initializing project..."
        firebase init firestore,functions,hosting,auth --project $PROJECT_ID --force || {
            log "❌ firebase init failed. Trying alternative plan..."
            firebase init firestore,functions,hosting --project $PROJECT_ID --force || { log "❌ Could not init Firebase project"; exit 1; }
        }
    else
        log "✅ firebase.json found"
    fi
}

ensure_functions_folder() {
    if [ ! -d "functions" ]; then
        log "⚠ functions folder missing. Creating..."
        mkdir functions
        cd functions
        npm init -y
        npm install firebase-admin firebase-functions express cors stripe || { log "❌ Failed npm install"; exit 1; }
        cd ..
    else
        log "✅ functions folder exists"
    fi
}

check_firestore_api() {
    log "⚡ Checking Firestore API status..."
    STATUS=$(curl -s -o /dev/null -w "%{http_code}" "https://firestore.googleapis.com/v1/projects/$PROJECT_ID/databases/(default)/documents")
    if [ "$STATUS" -ne 200 ]; then
        log "❌ Firestore API may be disabled. Enable it manually at:"
        log "https://console.developers.google.com/apis/api/firestore.googleapis.com/overview?project=$PROJECT_ID"
        read -p "Press ENTER after enabling Firestore API to continue..."
    else
        log "✅ Firestore API active"
    fi
}

seed_firestore() {
    log "⚡ Seeding Firestore with 50,000,000 VSD tokens and superadmin..."
    mkdir -p functions
    cat > functions/seed.js <<'EOF'
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();

async function seed() {
  await db.collection("tokens").doc("bank").set({
    totalSupply: 50000000,
    inCirculation: 0,
    lastUpdated: new Date().toISOString(),
  });
  await db.collection("users").doc("support@vndrmusic.com").set({
    email: "support@vndrmusic.com",
    role: "superadmin",
    name: "VNDRA Developer",
    walletBalance: 0,
    createdAt: new Date().toISOString(),
  });
  console.log("✅ Seeded tokens and superadmin");
}
seed();
EOF
    node functions/seed.js || log "⚠ Seeding failed; will retry later"
}

scaffold_dashboards() {
    log "⚡ Creating stub dashboards..."
    mkdir -p public/admin public/parent public/student public/teacher
    echo "<h1>Admin Dashboard</h1>" > public/admin/index.html
    echo "<h1>Parent Dashboard</h1>" > public/parent/index.html
    echo "<h1>Student Dashboard</h1>" > public/student/index.html
    echo "<h1>Teacher Dashboard</h1>" > public/teacher/index.html
}

start_emulators() {
    log "🚀 Starting Firebase Emulator Suite..."
    firebase emulators:start --only hosting,firestore,functions,auth &
    EMULATOR_PID=$!
    sleep 5
    if ! ps -p $EMULATOR_PID > /dev/null; then
        log "❌ Emulators failed to start. Trying alternative plan..."
        firebase emulators:start --only firestore,hosting &
        EMULATOR_PID=$!
        sleep 5
        ps -p $EMULATOR_PID > /dev/null || { log "❌ Could not start emulators"; exit 1; }
    fi
    log "✅ Emulators running (PID $EMULATOR_PID)"
}

heartbeat_monitor() {
    log "🫀 Heartbeat monitor started..."
    while true; do
        sleep $HEARTBEAT_INTERVAL
        if ! ps -p $EMULATOR_PID > /dev/null; then
            log "⚠ Emulator crashed. Restarting and reseeding..."
            start_emulators
            seed_firestore
        fi
    done
}

# =========================
# EXECUTION
# =========================

log "🚀 Starting robust local dev environment for VSDNETWORK"

ensure_firebase_cli
link_project
ensure_firebase_json
ensure_functions_folder
check_firestore_api
seed_firestore
scaffold_dashboards
start_emulators
heartbeat_monitor
