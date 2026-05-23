import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAGojtZgGjOX3okOy5UdzReFq6Gsq7B39g",
  authDomain: "she-d98fd.firebaseapp.com",
  projectId: "she-d98fd",
  storageBucket: "she-d98fd.firebasestorage.app",
  messagingSenderId: "118326014176",
  appId: "1:118326014176:web:9c1f22eb2d1b237d152085"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore
export const db = getFirestore(app);

export const initializeFirebase = () => {
  console.log('Firebase initialized');
};
