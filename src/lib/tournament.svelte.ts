import { setDoc, collection, doc, addDoc, QueryDocumentSnapshot, type DocumentData, type SnapshotOptions, getDocs, getDoc, updateDoc, FieldValue, arrayUnion, onSnapshot, type Unsubscribe } from "firebase/firestore";
import { db } from "./init-firebase.svelte";
import { setError } from "./error-dialog.svelte";

const TOURNAMENT_COLLECTION_PATH: string = "tournaments";

export interface Message{
    author: string;
    content: string;
}

let unsub: Unsubscribe = () => {};

export class Tourney{
    title: string;
    description: string;
    startTime: string;
    author: string;
    participants: string[] = [];
    discussion: Message[] = [];
    commenced: boolean = false;
    likes: string[] = [];

    constructor(title: string, description: string, startTime: string, author: string, participants?: string[], discussion?: Message[], commenced?: boolean, likes?: string[]){
        this.title = title;
        this.description = description;
        this.startTime = startTime;
        this.author = author;
        if(participants)
            this.participants = participants;
        if(discussion)
            this.discussion = discussion;
        if(commenced)
            this.commenced = commenced;
        if(likes)
            this.likes = likes;
    }

    static saveTourney(title: string, description: string, startTime: string, author: string){
        let newTourney = new Tourney(title, description, startTime, author);

        addDoc(collection(db, TOURNAMENT_COLLECTION_PATH).withConverter(tourneyConverter), newTourney)
        .then(() => {
            console.log("Torneo creato");
        })
        .catch((error) => {
            console.log("Errore nella creazione");

            setError(error.code + " " + error.message);
        })
    }

    saveTourney(){
        addDoc(collection(db, TOURNAMENT_COLLECTION_PATH).withConverter(tourneyConverter), this)
        .then(() => {
            console.log("Torneo creato");
        })
        .catch((error) => {
            console.log("Errore nella creazione");

            setError(error.code + " " + error.message)
        })
    }

    static getTournaments(){
        return getDocs(collection(db, TOURNAMENT_COLLECTION_PATH).withConverter(tourneyConverter));
    }

    static tourneySearch(tourneyId: string){
        unsub();
        unsub = onSnapshot(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter),
        (doc) => {
            const source = doc.metadata.hasPendingWrites ? "Local" : "Server";
            console.log("Modifiche da " + source);

            if(doc.exists()){
                selectTourney(doc.data());
            }
        },
        (error) => {
            console.log("Errore snapshot" + error.code);
        });
    }

    subscribe(tourneyId: string, username: string){
        updateDoc(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter), {
            participants: arrayUnion(username)
        });
    }

    postMessage(tourneyId: string, m: Message){
        updateDoc(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter), {
            discussion: arrayUnion(m)
        });
    }
}

const tourneyConverter = {
    toFirestore: (tourney: Tourney) => {
        return {
            title: tourney.title,
            description: tourney.description,
            startTime: tourney.startTime,
            author: tourney.author,
            participants: tourney.participants,
            discussion: tourney.discussion
        };
    },
    fromFirestore: (snapshot: QueryDocumentSnapshot<DocumentData, DocumentData>, options: SnapshotOptions) => {
        const data = snapshot.data(options);
        return new Tourney(data.title, data.description, data.startTime, data.author, data.participants, data.discussion);
    }
}

let selectedTourney = $state<Tourney | null>(null);

export function getSelectedTourney(){
    return selectedTourney;
}

export function selectTourney(t: Tourney){
    selectedTourney = t;
}