#!/bin/bash
# Gemini-style Firebase Local Dev Setup for VSD

PROJECT_ID="vsdnetwork-215206"

echo "🚀 Starting VSD Money Local Dev Setup..."

# 1. Install Firebase CLI if missing
if ! command -v firebase &> /dev/null; then
  echo "⚡ Firebase CLI not found. Installing..."
  npm install -g firebase-tools
fi

# 2. Firebase login (opens browser)
firebase login --no-localhost

# 3. Initialize Firebase if firebase.json missing
if [ ! -f firebase.json ]; then
  echo "⚡ Initializing Firebase project..."
  firebase init hosting,functions,firestore,auth --project $PROJECT_ID --force
fi

# 4. Install dependencies
echo "⚡ Installing npm dependencies..."
cd functions || exit
npm install firebase-admin firebase-functions stripe
cd ..

# 5. Ensure folders exist
mkdir -p functions src

# 6. Resolve port conflicts
HOSTING_PORT=9002
UI_PORT=4000
AUTH_PORT=9099
FIRESTORE_PORT=8080
LOGGING_PORT=4500
HUB_PORT=4400
FIRESTORE_WS_PORT=9150

echo "⚡ Updating firebase.json with local ports..."
if [ -f "firebase.json" ]; then
  jq --arg hp "$HOSTING_PORT" \
     --arg up "$UI_PORT" \
     --arg ap "$AUTH_PORT" \
     --arg fp "$FIRESTORE_PORT" \
     --arg lp "$LOGGING_PORT" \
     --arg hub "$HUB_PORT" \
     --arg ws "$FIRESTORE_WS_PORT" \
     '.emulators.hosting.port = ($hp | tonumber) |
      .emulators.ui.port = ($up | tonumber) |
      .emulators.auth.port = ($ap | tonumber) |
      .emulators.firestore.port = ($fp | tonumber) |
      .emulators.logging.port = ($lp | tonumber) |
      .emulators.hub.port = ($hub | tonumber)' \
     firebase.json > firebase.tmp.json && mv firebase.tmp.json firebase.json
else
    echo "⚠ firebase.json not found, skipping port update."
fi


# 7. Seed superadmin and sample users/transactions
echo "⚡ Seeding local data..."
node -e "
const admin = require('firebase-admin');
try {
    admin.initializeApp();
    (async () => {
      try {
        const db = admin.firestore();
        // Superadmin
        await db.collection('users').doc('superadmin').set({ role: 'superadmin', createdAt: new Date() });
        // Sample user
        await db.collection('users').doc('sampleuser').set({ role: 'user', createdAt: new Date() });
        // Sample transaction
        await db.collection('transactions').add({ user: 'sampleuser', amount: 100, createdAt: new Date() });
        console.log('✅ Local sample data seeded successfully');
      } catch(e) {
        console.warn('⚠ Could not seed sample data, skipping...', e.message);
      }
    })();
} catch (e) {
    console.warn('⚠ Could not initialize firebase-admin, have you configured your environment?', e.message);
}
"

# 8. Start Firebase Emulator Suite with automatic restart
echo "🚀 Starting Firebase Emulator Suite..."
while true; do
  firebase emulators:start --project $PROJECT_ID
  echo "⚠ Firebase emulators crashed or stopped. Restarting in 3s..."
  sleep 3
done
