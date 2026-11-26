import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, deleteUser, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile, type User, type UserCredential } from "firebase/auth";
import { createContext } from "svelte";

const firebaseConfig = {
    apiKey: "AIzaSyBc3O5QFyiY7L3G5e4EwPDYR8LjH9KZZwk",
    authDomain: "pagina-login-58b20.firebaseapp.com",
    projectId: "pagina-login-58b20",
    storageBucket: "pagina-login-58b20.firebasestorage.app",
    messagingSenderId: "700794939914",
    appId: "1:700794939914:web:9fd89e6867e0f56b424df3"
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let user = $state<User | null>(null);
let logState = $derived(user !== null);
let errorMessage = $state("");
let errorState = $derived(errorMessage !== "");

onAuthStateChanged(
    auth,
    (currentUser) => {
        user = currentUser;
        if(currentUser){
            console.log("Utente loggato");
            
            errorState = false;
            errorMessage = "";
        }else{
            console.log("Nessun utente loggato");
        }
    }
);

export function signUp(email: string, password: string): Promise<void>{
    return createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            console.log("Registrazione avvenuta");
            
            const userInfo = userCredential.user;
            
        })
        .catch((error) => {
            errorState = true;
            errorMessage = error.code;
        })
}

export function signIn(email: string, password: string): Promise<void | UserCredential>{
    return signInWithEmailAndPassword(auth, email, password)
        .catch((error) => {
            errorState = true;
            errorMessage = error.code;
        });
}

export function logOut(): Promise<void>{
    return signOut(auth)
        .then(() => {
            user = null;
            console.log("Utente sloggato");
        })
        .catch((error) => {
            console.log("Errore durante log out")
        });
}

export function profileUpdate(username?: string | null, photoURL?: string | null){
    if(user){
        return updateProfile(user, {
                displayName: username,
                photoURL: photoURL
            })
            .then(() => {
                console.log("Profilo aggiornato")
            })
            .catch((error) => {
                console.log("Errore nell'aggiornamento")

                errorState = true;
                errorMessage = error.code;
            });
    }
    return Promise.reject();
}

export function deleteAccount(){
    if(user){
        return deleteUser(user)
            .then(() => {
                console.log("Utente cancellato");
            })
            .catch((error) => {
                console.log("Errore durante la cancellazione");
            })
    }

    return Promise.reject();
}

export function passwordEqual(p1: string, p2: string): boolean{
    let res: boolean = p1 == p2;

    if(!res){
        errorState = true;
        errorMessage = "Le password non coincidono";
    }

    return res;
}

export function getUserState(): [User | null, boolean]{
    return [user, logState];
}

export function getErrorState(): [string, boolean]{
    return [errorMessage, errorState];
}