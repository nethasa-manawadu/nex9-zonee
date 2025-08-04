import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

/*
const firebaseConfig = {
  apiKey: "AIzaSyASJwHITfpnaP6oxjg4N9wE1D6ipFhB0-M",
  authDomain: "nex9-8f73b.firebaseapp.com",
  projectId: "nex9-8f73b",
  storageBucket: "nex9-8f73b.firebasestorage.app",
  messagingSenderId: "1032581175176",
  appId: "1:1032581175176:web:95f77d24d06d9e8d3c4c3d",
  measurementId: "G-GCPM58F2G0"
};  */

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID,
  measurementId: import.meta.env.VITE_MEASUREMENT_ID,
}; 

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { db, auth };