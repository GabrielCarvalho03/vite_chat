// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDbhFfjKWrIWz_EEmiXfrmJ69Z_ab7utSY",
  authDomain: "finance-350fb.firebaseapp.com",
  databaseURL: "https://finance-350fb-default-rtdb.firebaseio.com",
  projectId: "finance-350fb",
  storageBucket: "finance-350fb.firebasestorage.app",
  messagingSenderId: "209660527764",
  appId: "1:209660527764:web:4723545dd1925fd193a081",
  measurementId: "G-GG8192BVZC",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
