// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBoMIC8Ui2j0TC3H6E8atD_Dw4n8VUUfJU",
  authDomain: "gpa-calculator-3c3eb.firebaseapp.com",
  projectId: "gpa-calculator-3c3eb",
  storageBucket: "gpa-calculator-3c3eb.firebasestorage.app",
  messagingSenderId: "879567790470",
  appId: "1:879567790470:web:439cd4d75d6ebc85350c07",
  measurementId: "G-6CZGVCXJHF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, googleProvider };