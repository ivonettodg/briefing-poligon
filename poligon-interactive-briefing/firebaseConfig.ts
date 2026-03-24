import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3SC0jo5_qSDBDTphtfYerQ7mgulHMPcM",
  authDomain: "briefing-poligon-4d380.firebaseapp.com",
  projectId: "briefing-poligon-4d380",
  storageBucket: "briefing-poligon-4d380.firebasestorage.app",
  messagingSenderId: "967915621262",
  appId: "1:967915621262:web:5e0035d3749875a428f2df"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
