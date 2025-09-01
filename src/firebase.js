import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyBEOij-JHR7rDpecWq8tF9p2d7mrBUMmrY",
    authDomain: "personel-website-e3c0c.firebaseapp.com",
    projectId: "personel-website-e3c0c",
    storageBucket: "personel-website-e3c0c.firebasestorage.app",
    messagingSenderId: "723773733605",
    appId: "1:723773733605:web:b80b5291cda64bfa50720c",
    measurementId: "G-Z6S4NG71L0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
