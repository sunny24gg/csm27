/* ============================================================
   CSM 2K23-27 | firebase-config.js
   Main Firebase initializer — app + analytics + Firestore
   ============================================================ */
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0Gd1MCcDmvAlgAqmXn9JXeHOyK4wm96E",
  authDomain: "class2327.firebaseapp.com",
  projectId: "class2327",
  storageBucket: "class2327.firebasestorage.app",
  messagingSenderId: "720683957716",
  appId: "1:720683957716:web:dfe57e2b8865a0f0e9ea41",
  measurementId: "G-4786CTMHKC"
};

// Re-use existing app if already initialized
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApps()[0];

// Firestore database
const db = getFirestore(app);

// Analytics (optional — not available on file://)
let analytics = null;
isSupported().then(supported => {
  if (supported) {
    analytics = getAnalytics(app);
    window.firebaseAnalytics = analytics;
    console.log('[CSM] Firebase Analytics initialized');
  }
}).catch(() => {});

// Expose globally for non-module scripts
window.firebaseApp = app;
window.firebaseDB  = db;

export { app, db, analytics, firebaseConfig };
