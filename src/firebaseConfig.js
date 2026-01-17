// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD6oflqPp_o7iPvEg9DNrQe3zuT01adg3E",
  authDomain: "trade2news.firebaseapp.com",
  projectId: "trade2news",
  storageBucket: "trade2news.firebasestorage.app",
  messagingSenderId: "676744770705",
  appId: "1:676744770705:web:b6c84a7e9ceaac8e17fb30",
  measurementId: "G-2XGQH5ZNGT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
