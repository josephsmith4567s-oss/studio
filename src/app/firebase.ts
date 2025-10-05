'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCZiKkcsgefK_oG0GEJsmslO6TqvW4qFmg",
  authDomain: "integrumpsi-v4.firebaseapp.com",
  projectId: "integrumpsi-v4",
  storageBucket: "integrumpsi-v4.appspot.com",
  messagingSenderId: "350088637337",
  appId: "1:350088637337:web:dd436cd38e1c045d9a4108",
  measurementId: "G-GG44ZF4LMY"
};

// Initialize Firebase
let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

auth = getAuth(app);
db = getFirestore(app);

export { app, auth, db };
