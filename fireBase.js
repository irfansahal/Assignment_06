// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration

const firebaseConfig = {

  apiKey: "AIzaSyBozR3eQD_YUaHj801mPJ7rIAVitxQuJjM",

  authDomain: "assignment6-project-6dc29.firebaseapp.com",

  projectId: "assignment6-project-6dc29",

  storageBucket: "assignment6-project-6dc29.firebasestorage.app",

  messagingSenderId: "1002845588623",

  appId: "1:1002845588623:web:8eed8ae3f4ed7cf4dbb4fa"

};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)

export const auth = getAuth(app)



