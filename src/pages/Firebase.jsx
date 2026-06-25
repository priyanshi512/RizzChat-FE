// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCjPV3kNvGEysSc8Re-zWWT9SPVsBQgYbg",
  authDomain: "auth-6af4a.firebaseapp.com",
  projectId: "auth-6af4a",
  storageBucket: "auth-6af4a.firebasestorage.app",
  messagingSenderId: "302342335659",
  appId: "1:302342335659:web:ef3531c60211df56aedbee",
  measurementId: "G-BCN833NGE2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;