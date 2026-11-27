import { initializeApp } from "firebase/app";
import { initializeFirestore, collection, getDocs, writeBatch, doc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBP7FFQfTrxh8RZeEibD9kLbXqMBqXx4I4",
  authDomain: "sltmatrix.firebaseapp.com",
  projectId: "sltmatrix",
  storageBucket: "sltmatrix.firebasestorage.app",
  messagingSenderId: "742298639929",
  appId: "1:742298639929:web:c352d1f718cebd22a677e8",
  measurementId: "G-VWYEPTYV1R"
};

const app = initializeApp(firebaseConfig);
const db = initializeFirestore(app, { ignoreUndefinedProperties: true });

async function clearCollection(colName) {
  const colRef = collection(db, colName);
  const snap = await getDocs(colRef);
  console.log(`Found ${snap.size} documents in '${colName}' to delete.`);
  
  if (snap.size === 0) return;

  const BATCH_SIZE = 400;
  const docs = snap.docs;
  for (let i = 0; i < docs.length; i += BATCH_SIZE) {
    const chunk = docs.slice(i, i + BATCH_SIZE);
    const batch = writeBatch(db);
    for (const d of chunk) {
      batch.delete(d.ref);
    }
    await batch.commit();
    console.log(`Deleted ${i + chunk.length} of ${docs.length} from '${colName}'.`);
  }
}

async function main() {
  try {
    console.log("=== Flushing Firestore Collections ===");
    await clearCollection("inventory");
    await clearCollection("ledger");
    await clearCollection("customerIssuances");
    await clearCollection("transfers");
    await clearCollection("alerts");
    console.log("=== Firestore Flush Completed Successfully ===");
    process.exit(0);
  } catch (err) {
    console.error("Flush error:", err);
    process.exit(1);
  }
}

main();
