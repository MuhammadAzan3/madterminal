import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {

  apiKey: "AIzaSyBPh860pKP9qSDaqzp0g_4SQFX0s7_m8B0",

  authDomain: "toolshareapp-f4583.firebaseapp.com",

  projectId: "toolshareapp-f4583",

  storageBucket: "toolshareapp-f4583.firebasestorage.app",

  messagingSenderId: "264514941358",

  appId: "1:264514941358:web:55affa140b5ce6beb1983f",

};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);