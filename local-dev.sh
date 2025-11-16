#!/usr/bin/env bash

# This script is a consolidation of the best features from previous dev scripts.
# It provides a robust, autonomous local development setup.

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
HOSTING_PORT=$(find_free_port 9002)
FIRESTORE_PORT=$(find_free_port 8080)
AUTH_PORT=$(find_free_port 9099)
FUNCTIONS_PORT=$(find_free_port 5001)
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
  # Note: The project ID is hardcoded here for simplicity. 
  # In a more generic script, this could be an argument.
  firebase init functions,firestore,hosting,auth --project vsdnetwork-215206
fi

# --- Install dependencies ---
echo "📦 Installing dependencies..."
if [ -d "functions" ]; then
    cd functions
    npm install firebase-admin firebase-functions stripe
    cd ..
else
    echo "⚠️ 'functions' directory not found. Skipping dependency installation for functions."
fi


# --- Seed sample data ---
echo "⚡ Creating sample users & transactions..."
# You would replace these with your actual seeding script commands.
# Example: node functions/seed-superadmin.js || echo "⚠ Failed to create superadmin"
# For now, we'll assume the emulators will start with a clean slate or data from a previous session.
echo "ℹ️ Note: Data seeding should be done via your application logic or a dedicated seeding script run against the emulators."


# --- Update firebase.json ports dynamically ---
echo "🔧 Updating firebase.json ports..."
# This uses jq to update the ports. Ensure jq is installed or use an alternative method.
if command -v jq &> /dev/null; then
    jq --arg hp "$HOSTING_PORT" \
       --arg fp "$FIRESTORE_PORT" \
       --arg ap "$AUTH_PORT" \
       --arg up "$UI_PORT" \
       --arg funcp "$FUNCTIONS_PORT" \
       '.emulators.hosting.port = ($hp | tonumber) |
        .emulators.firestore.port = ($fp | tonumber) |
        .emulators.auth.port = ($ap | tonumber) |
        .emulators.ui.port = ($up | tonumber) |
        .emulators.functions.port = ($funcp | tonumber)' firebase.json > firebase.tmp.json && mv firebase.tmp.json firebase.json
else
    echo "⚠️ 'jq' is not installed. Unable to dynamically update ports in firebase.json. The script will rely on the existing port configuration."
fi


# --- Start emulators ---
echo "🚀 Starting Firebase Emulator Suite..."
# Using --project with a dummy ID for emulator consistency
firebase emulators:start --project vsdnetwork-215206
