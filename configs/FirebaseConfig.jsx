// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAMSzftKUL9o724xYyeX7iPvUDfMc-VWms",
    authDomain: "projects-1c8d3.firebaseapp.com",
    projectId: "projects-1c8d3",
    storageBucket: "projects-1c8d3.appspot.com",
    messagingSenderId: "331689219940",
    appId: "1:331689219940:web:7d62221d4afbfa37f94c71",
    measurementId: "G-QKLSC0CQ7T"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);