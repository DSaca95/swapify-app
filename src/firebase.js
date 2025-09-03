// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getStorage} from "firebase/storage";
import {getDatabase} from "firebase/database"
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA__uETJHqiy0TJcFD_Jc5X5WkCjlDLbBI",
  authDomain: "swapify-796c6.firebaseapp.com",
  databaseURL: "https://swapify-796c6-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "swapify-796c6",
  storageBucket: "swapify-796c6.firebasestorage.app",
  messagingSenderId: "657145093738",
  appId: "1:657145093738:web:ca70edb4c957a1541e7413"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
export const database = getDatabase(app);
export const auth = getAuth(app)