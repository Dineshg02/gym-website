import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDgQnVKaea6XOMkpDnTJ_tFsImdRpW9I3s",
    authDomain: "gym-website-61455.firebaseapp.com",
    projectId: "gym-website-61455",
    storageBucket: "gym-website-61455.firebasestorage.app",
    messagingSenderId: "245357764749",
    appId: "1:245357764749:web:611227bf20dc6859c782c4",
    measurementId: "G-N0JYH9QZ7Z"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);