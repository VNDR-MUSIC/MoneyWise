#!/usr/bin/env bash

echo "🚀 Starting VSD Money Local Dev Setup..."

# --- Utility: find free port ---
find_free_port() {
  local PORT
  while : ; do
    PORT=$(( ( RANDOM % 1000 ) + $1 ))
    if ! lsof -i :"$PORT" >/dev/null 2>&1 ; then
      echo $PORT
      return
    fi
  done
}

# --- Pick free ports ---
HOSTING_PORT=$(find_free_port 9000)
FIRESTORE_PORT=$(find_free_port 8100)
AUTH_PORT=$(find_free_port 9000)
FUNCTIONS_PORT=$(find_free_port 5000)
UI_PORT=$(find_free_port 4000)

echo "📌 Using ports:"
echo "Hosting: $HOSTING_PORT"
echo "Firestore: $FIRESTORE_PORT"
echo "Auth: $AUTH_PORT"
echo "Functions: $FUNCTIONS_PORT"
echo "Emulator UI: $UI_PORT"

# --- Install Firebase CLI if missing ---
if ! command -v firebase &> /dev/null; then
  echo "⚡ Installing Firebase CLI..."
  npm install -g firebase-tools
fi

# --- Login to Firebase ---
echo "🌐 Logging in to Firebase..."
firebase login --no-localhost

# --- Initialize Firebase if firebase.json missing ---
if [ ! -f firebase.json ]; then
  echo "⚡ Initializing Firebase project..."
  firebase init functions,firestore,hosting,auth --project vsdnetwork-215206
fi

# --- Install dependencies ---
echo "📦 Installing dependencies..."
cd functions || exit
npm install firebase-admin firebase-functions stripe
cd ..

# --- Seed sample data ---
echo "⚡ Creating sample users & transactions..."
# replace with your seeding script commands
node functions/seed-superadmin.js || echo "⚠ Failed to create superadmin"
node functions/seed-sample-users.js || echo "⚠ Failed to create sample users"
node functions/seed-sample-transactions.js || echo "⚠ Failed to create sample transactions"

# --- Update firebase.json ports dynamically ---
echo "🔧 Updating firebase.json ports..."
jq --arg hp "$HOSTING_PORT" \
   --arg fp "$FIRESTORE_PORT" \
   --arg ap "$AUTH_PORT" \
   --arg up "$UI_PORT" \
   '.emulators.hosting.port = ($hp | tonumber) |
    .emulators.firestore.port = ($fp | tonumber) |
    .emulators.auth.port = ($ap | tonumber) |
    .emulators.ui.port = ($up | tonumber)' firebase.json > firebase.tmp.json && mv firebase.tmp.json firebase.json

# --- Start emulators ---
echo "🚀 Starting Firebase Emulator Suite..."
firebase emulators:start --project vsdnetwork-215206
