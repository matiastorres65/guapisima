import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "guapisima-estudio-2026",
  appId: "1:125468283924:web:fb5d151e44e8fa63388301",
  storageBucket: "guapisima-estudio-2026.firebasestorage.app",
  apiKey: "AIzaSyAP6ohrMW-zDZCQgciw0D1j59wbKD_yprY",
  authDomain: "guapisima-estudio-2026.firebaseapp.com",
  messagingSenderId: "125468283924",
};

// Initialize Firebase only once
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
