// Firebase init for the web app. The web build uses browserLocalPersistence
// (localStorage) instead of the RN AsyncStorage persistence used by todo-expo.
// AuthContext / useAuth own onAuthStateChanged + route gating — this only stands up app + auth.

import { getApp, getApps, initializeApp } from "firebase/app";
import {
  type Auth,
  browserLocalPersistence,
  getAuth,
  initializeAuth,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
};

// Guard re-init across Fast Refresh.
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// initializeAuth must run exactly once per app; fall back to getAuth if already initialized.
let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: browserLocalPersistence,
  });
} catch {
  auth = getAuth(app);
}

export { app, auth };
