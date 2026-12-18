
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// Weka Firebase configuration yako hapa
const firebaseConfig = {
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCSxdzsMbaVH3HckgPRJ2SkLqXVeRL2zvc",
  authDomain: "smart-student-election.firebaseapp.com",
  projectId: "smart-student-election",
  storageBucket: "smart-student-election.firebasestorage.app",
  messagingSenderId: "394991659738",
  appId: "1:394991659738:web:3f694d2f8acfe236ccd3e3",
  measurementId: "G-684GZFLEM3"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("Firebase connected successfully!");
