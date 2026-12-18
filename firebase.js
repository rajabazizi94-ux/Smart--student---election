
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// Weka Firebase configuration yako hapa
const firebaseConfig = {
    apiKey: "WEKA_API_KEY",
    authDomain: "WEKA_AUTH_DOMAIN",
    projectId: "WEKA_PROJECT_ID",
    storageBucket: "WEKA_STORAGE_BUCKET",
    messagingSenderId: "WEKA_SENDER_ID",
    appId: "WEKA_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("Firebase connected successfully!");
