import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBYZ-lf_HNUGlVQnivHuHZc2jiTnbZRbn0",
  authDomain: "fullapp-76deb.firebaseapp.com",
  projectId: "fullapp-76deb",
  storageBucket: "fullapp-76deb.firebasestorage.app",
  messagingSenderId: "557145307532",
  appId: "1:557145307532:web:a2bb0268b4ab9859173ea9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  signInWithPopup,
  googleProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  onAuthStateChanged
};
