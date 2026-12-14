import { clearError, setError } from "./error-dialog.svelte";
import { auth, googleProvider } from "./init-firebase.svelte";
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, type User, type UserCredential } from "firebase/auth";
import type { Tourney } from "./tournament.svelte";

let user = $state<User | null>(null);

let googleAccessToken = $state<string | undefined>(undefined);

onAuthStateChanged(
    auth,
    (currentUser) => {
        user = currentUser;
        if(currentUser){
            console.log("Utente loggato");
            console.log(googleAccessToken);

            clearError();

            if("Notification" in window && Notification.permission !== "granted"){
                Notification.requestPermission()
                .then((p) => {
                    console.log("Permesso: " + p);
                })
                .catch((e) => {
                    console.log(e);
                })
            }
        }else{
            googleAccessToken = undefined;
            
            console.log("Nessun utente loggato");
        }
    }
);

export function signUp(email: string, password: string): Promise<void>{
    return createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            console.log("Registrazione avvenuta");

            user = userCredential.user
        })
        .catch((error) => {
            setError(error.code);
        })
}

export function signIn(email: string, password: string): Promise<void | UserCredential>{
    return signInWithEmailAndPassword(auth, email, password).then((userCredential) => {
            user = userCredential.user
        })
        .catch((error) => {
            setError(error.code);
        });
}

export function signInWithGoogle(){
    return signInWithPopup(auth, googleProvider)
        .then((result) => {
            console.log("login con google");

            googleAccessToken = GoogleAuthProvider.credentialFromResult(result)?.accessToken;

            if(googleAccessToken){
                sessionStorage.setItem('google-access-token', googleAccessToken);
            }

            user = result.user;
        })
        .catch((error) => {
            setError(error.code);
        });
}

export function logOut(): Promise<void>{
    return signOut(auth)
        .then(() => {
            user = null;
            sessionStorage.removeItem('google-access-token');
            console.log("Utente sloggato");
        })
        .catch((error) => {
            console.log("Errore durante log out")
        });
}

export function passwordEqual(p1: string, p2: string): boolean{
    let res: boolean = p1 == p2;

    if(!res){
        setError("Le password non coincidono");
    }

    return res;
}

export function getUserState(): User | null{
    return user;
}

export function getGoogleAccessToken(){
    return googleAccessToken;
}

export async function postOnCalendar(t: Tourney){
    console.log(googleAccessToken);
    
    const response = await fetch("https://www.googleapis.com/calendar/v3/calendars/primary/events", {
        method: "POST",
        headers: {
            'Authorization': 'Bearer ' + googleAccessToken,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            start: {
                dateTime: t.startTime,
                timeZone: "Europe/Rome"
            },
            end: {
                dateTime: t.startTime,
                timeZone: "Europe/Rome"
            }
        })
    })

    const message = await response.text();
    console.log("Risposta: " + message);
}