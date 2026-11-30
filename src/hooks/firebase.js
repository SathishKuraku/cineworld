
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDMt2TXpcLYXJpWDFbtdDai9cFeVSz69Ts",
  authDomain: "react-debcd.firebaseapp.com",
  projectId: "react-debcd",
  storageBucket: "react-debcd.firebasestorage.app",
  messagingSenderId: "676893191983",
  appId: "1:676893191983:web:241fa02c52960440f8bbda",
  measurementId: "G-7E31S9LSEP"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);