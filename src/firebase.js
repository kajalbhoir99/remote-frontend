
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔹 Replace these values with your Firebase project’s actual config
const firebaseConfig = {
  apiKey: "AIzaSyBxZ6L8imy3VPjcLXZ4zrjsfGIBecw0iWA",
  authDomain: "remote-697a7.firebaseapp.com",
  projectId: "remote-697a7",
  storageBucket: "remote-697a7.appspot.com", // ✅ FIXED HERE
  messagingSenderId: "493398251663",
  appId: "1:493398251663:web:b3ce149b3486ea6a2478fa",
  measurementId: "G-SEHY8T8EZZ",
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔹 Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

// 🔹 Export them
export { auth, db };
