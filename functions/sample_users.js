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
