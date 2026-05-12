import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB2-XhqUE9ICQo1BAbHEwFdIMJJdLreKdw",
  authDomain: "aulas-ads.firebaseapp.com",
  projectId: "aulas-ads",
  storageBucket: "aulas-ads.firebasestorage.app",
  messagingSenderId: "662113415679",
  appId: "1:662113415679:web:52217b3ebe8c29e11637ca",
  measurementId: "G-GY9ZS9438Z"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;