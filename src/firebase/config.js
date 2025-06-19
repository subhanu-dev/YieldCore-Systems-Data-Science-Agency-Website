import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Replace these placeholder values with your actual Firebase project configuration
// You can find these values in your Firebase console -> Project settings -> Your apps
const firebaseConfig = {
  apiKey: "AIzaSyA-bL3Rk-feThst74qBDcXIsQmYy1FEsX4",
  authDomain: "testing-47076.firebaseapp.com",
  projectId: "testing-47076",
  storageBucket: "testing-47076.firebasestorage.app",
  messagingSenderId: "1079634667127",
  appId: "1:1079634667127:web:46e520861b9d482a7f8872",
  measurementId: "G-8VJLNF61KH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
