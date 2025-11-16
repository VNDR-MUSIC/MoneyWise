
const admin = require('firebase-admin');

// Initialize the Firebase Admin SDK
// Ensure your service account credentials are set up in your environment
// (e.g., GOOGLE_APPLICATION_CREDENTIALS)
try {
  admin.initializeApp();
} catch (e) {
  // App may already be initialized
}

const db = admin.firestore();
const auth = admin.auth();

const SUPERADMIN_UID = 'Qo5XDQqvLegs7MrkLd0NOvsJokr2';

async function setSuperAdmin() {
  if (!SUPERADMIN_UID) {
    console.error('Error: SUPERADMIN_UID is not set.');
    return;
  }

  try {
    // Set custom user claim for role-based access control
    await auth.setCustomUserClaims(SUPERADMIN_UID, { role: 'superadmin' });

    // Also update the user's document in Firestore to reflect the role change
    const userRef = db.collection('users').doc(SUPERADMIN_UID);
    await userRef.update({
      role: 'superadmin'
    });

    console.log(`Successfully made user ${SUPERADMIN_UID} a superadmin.`);
    
  } catch (error) {
    console.error(`Error setting superadmin role for user ${SUPERADMIN_UID}:`, error);
  }
}

setSuperAdmin();
