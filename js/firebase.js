// Firebase Configuration

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBvayRJx-6L-0JMAETdByL-8x34qDJWx80",
  authDomain: "amg-luxury-wheels.firebaseapp.com",
  projectId: "amg-luxury-wheels",
  storageBucket: "amg-luxury-wheels.firebasestorage.app",
  messagingSenderId: "191662741039",
  appId: "1:191662741039:web:6a6306f0206731b0f818da",
  measurementId: "G-8YTR6RTMJR"
};

const app = initializeApp(firebaseConfig);

// Export Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;