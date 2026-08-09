import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBaAw2w4WGYu81G0iL7hYoL8qYozd0Ix64",
  authDomain: "project-ai-af956.firebaseapp.com",
  projectId: "project-ai-af956",
  storageBucket: "project-ai-af956.firebasestorage.app",
  messagingSenderId: "42078205532",
  appId: "1:42078205532:web:3c5a96b6f336c2ce6fd899",
  measurementId: "G-D118KDQZKB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;