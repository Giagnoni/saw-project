import { setDoc, collection, doc, addDoc, QueryDocumentSnapshot, type DocumentData, type SnapshotOptions, getDocs } from "firebase/firestore";
import { db } from "./init-firebase.svelte";
import { setError } from "./error-dialog.svelte";

const TOURNAMENT_COLLECTION_PATH: string = "tournaments";

export class Tourney{
    title: string;
    description: string;
    startTime: string;
    author: string;

    constructor(title: string, description: string, startTime: string, author: string){
        this.title = title;
        this.description = description;
        this.startTime = startTime;
        this.author = author;
    }

    static saveTourney(title: string, description: string, startTime: string, author: string){
        let newTourney = new Tourney(title, description, startTime, author);

        addDoc(collection(db, TOURNAMENT_COLLECTION_PATH).withConverter(tourneyConverter), newTourney)
        .then(() => {
            console.log("Torneo creato");
        })
        .catch((error) => {
            console.log("Errore nella creazione");

            setError(error.code + " " + error.message)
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
}

const tourneyConverter = {
    toFirestore: (tourney: Tourney) => {
        return {
            title: tourney.title,
            description: tourney.description,
            startTime: tourney.startTime,
            author: tourney.author
        };
    },
    fromFirestore: (snapshot: QueryDocumentSnapshot<DocumentData, DocumentData>, options: SnapshotOptions) => {
        const data = snapshot.data(options);
        return new Tourney(data.title, data.description, data.startTime, data.author);
    }
}