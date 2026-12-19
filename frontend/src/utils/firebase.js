
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "intervue-bba3c.firebaseapp.com",
  projectId: "intervue-bba3c",
  storageBucket: "intervue-bba3c.firebasestorage.app",
  messagingSenderId: "962095242062",
  appId: "1:962095242062:web:a355b6a557c3bc278cdc1f",
  measurementId: "G-RDG7F13NRD"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}