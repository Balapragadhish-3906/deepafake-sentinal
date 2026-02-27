import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { firebaseConfig as studioConfig } from "@/firebase/config";

// Build config by merging studio config and env vars
// Construct the bucket name explicitly to prevent storage/retry-limit-exceeded errors
const projectId = studioConfig.projectId || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 
                      studioConfig.storageBucket || 
                      (projectId ? `${projectId}.firebasestorage.app` : undefined);

const firebaseConfig = {
  ...studioConfig,
  apiKey: studioConfig.apiKey || process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDummyKey",
  authDomain: studioConfig.authDomain || process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: projectId,
  storageBucket: storageBucket,
  messagingSenderId: studioConfig.messagingSenderId || process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: studioConfig.appId || process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

if (typeof window !== 'undefined') {
  console.log(`[Firebase Storage] Initialized with bucket: ${storage.app.options.storageBucket}`);
}

export { app, auth, db, storage };
