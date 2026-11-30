
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBZ2GZEr-_L9dNSVWrvWxYyhvnxKoKq1k8",
  authDomain: "reward-bd-e9b41.firebaseapp.com",
  projectId: "reward-bd-e9b41",
  storageBucket: "reward-bd-e9b41.firebasestorage.app",
  messagingSenderId: "650328764093",
  appId: "1:650328764093:web:27ccd067c057c0f0e751d4"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
