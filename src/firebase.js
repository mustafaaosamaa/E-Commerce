import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAmhc14lFxHJe36flM2jTzGJ3Ih5mH0YKk",
  authDomain: "ecommerce-app-9e4e6.firebaseapp.com",
  projectId: "ecommerce-app-9e4e6",
  storageBucket: "ecommerce-app-9e4e6.firebasestorage.app",
  messagingSenderId: "433402695715",
  appId: "1:433402695715:web:a897f5be263e0c97f6a196"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();