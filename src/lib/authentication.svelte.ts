import { clearError, setError } from "./error-dialog.svelte";
import { auth } from "./init-firebase.svelte";
import { createUserWithEmailAndPassword, deleteUser, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile, type User, type UserCredential } from "firebase/auth";



let user = $state<User | null>(null);
let logState = $derived(user !== null);

onAuthStateChanged(
    auth,
    (currentUser) => {
        user = currentUser;
        if(currentUser){
            console.log("Utente loggato");
            
            clearError();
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
            setError(error.code);
        })
}

export function signIn(email: string, password: string): Promise<void | UserCredential>{
    return signInWithEmailAndPassword(auth, email, password)
        .catch((error) => {
            setError(error.code);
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

                setError(error.code);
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
        setError("Le password non coincidono");
    }

    return res;
}

export function getUserState(): [User | null, boolean]{
    return [user, logState];
}