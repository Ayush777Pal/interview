// there are permissions but much more limited as compared to admin functionality

import { initializeApp,getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA4CQ0TQmssRTIgEkD5c_0lEOZK1H_Pips",
  authDomain: "ayush-view.firebaseapp.com",
  projectId: "ayush-view",
  storageBucket: "ayush-view.firebasestorage.app",
  messagingSenderId: "464943393427",
  appId: "1:464943393427:web:b1c2cb78b9e3ceabf4bb66",
  measurementId: "G-5KFLRW30BK"
};

// Initialize Firebase
const app =!getApps.length?initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);


