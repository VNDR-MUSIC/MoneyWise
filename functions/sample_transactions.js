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
