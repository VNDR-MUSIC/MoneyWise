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
