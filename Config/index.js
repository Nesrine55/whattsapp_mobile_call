// Import the functions you need from the SDKs you need
import app from "firebase/compat/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import "firebase/compat/auth";
import "firebase/compat/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCvgJa4lBqEHdDuWWS5xjfNsfEw6TevEos",
  authDomain: "whatsapp-2807b.firebaseapp.com",
  databaseURL: "https://whatsapp-2807b-default-rtdb.firebaseio.com",
  projectId: "whatsapp-2807b",
  storageBucket: "whatsapp-2807b.firebasestorage.app",
  messagingSenderId: "436740841392",
  appId: "1:436740841392:web:92b5a73d5bb8bf3ff14075"
};

// Initialize Firebase
const firebase = app.initializeApp(firebaseConfig);
export default firebase;