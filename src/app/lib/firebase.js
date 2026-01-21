// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6mDUpk-CKu9O94WLHmLWgOQeAxqlSUiQ",
  authDomain: "todo-de4b2.firebaseapp.com",
  projectId: "todo-de4b2",
  storageBucket: "todo-de4b2.firebasestorage.app",
  messagingSenderId: "447211781282",
  appId: "1:447211781282:web:c481e5eef38e2902316bfb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);