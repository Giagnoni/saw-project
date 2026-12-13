import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { enableIndexedDbPersistence, getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBc3O5QFyiY7L3G5e4EwPDYR8LjH9KZZwk",
    authDomain: "pagina-login-58b20.firebaseapp.com",
    projectId: "pagina-login-58b20",
    storageBucket: "pagina-login-58b20.firebasestorage.app",
    messagingSenderId: "700794939914",
    appId: "1:700794939914:web:9fd89e6867e0f56b424df3"
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope("https://www.googleapis.com/auth/calendar.events");

export const db = getFirestore(app);
enableIndexedDbPersistence(db)
.catch((e) => {
    console.log(e.code);
})