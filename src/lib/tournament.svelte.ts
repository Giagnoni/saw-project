import { setDoc, collection, doc, addDoc, QueryDocumentSnapshot, type DocumentData, type SnapshotOptions, getDocs, getDoc, updateDoc, FieldValue, arrayUnion, onSnapshot, type Unsubscribe, arrayRemove, query, where } from "firebase/firestore";
import { db } from "./init-firebase.svelte";
import { setError } from "./error-dialog.svelte";

const TOURNAMENT_COLLECTION_PATH: string = "tournaments";

export interface Message{
    author: string;
    content: string;
}

let unsub: Unsubscribe = () => {};

export enum TourneyState{
    PREPARING,
    COMMENCED,
    FINISHED
}

export class Match{
    p1uid: string;
    p2uid: string;
    p1points: number = 0;
    p2points: number = 0;
    settled: boolean = false;

    constructor(
        p1uid: string,
        p2uid: string,
        p1points?: number,
        p2points?: number,
        settled?: boolean
    ){
        this.p1uid = p1uid;
        this.p2uid = p2uid;
        if(p1points)
            this.p1points = p1points;
        if(p2points)
            this.p2points = p2points;
        if(settled)
            this.settled = settled;
    }
    
    settle(): string{
        return (this.settled = this.p1points >= this.p2points) ? this.p1uid : this.p2uid;
    }

    toPlaiObject(){
        return {
            p1uid: this.p1uid,
            p2uid: this.p2uid,
            p1points: this.p1points,
            p2points: this.p2points,
            settled: this.settled
        };
    }
}

export class Tourney{
    title: string;
    description: string;
    startTime: string;
    author: string;
    authorUID: string;
    participants: string[] = [];
    roundWinners: string[] = [];
    matches: Match[] = [];
    discussion: Message[] = [];
    state: TourneyState = TourneyState.PREPARING;
    likes: string[] = [];

    constructor(
        title: string,
        description: string,
        startTime: string,
        author: string,
        authorUID: string,
        participants?: string[],
        roundWinners?: string[],
        matches?: Match[],
        discussion?: Message[],
        state?: TourneyState,
        likes?: string[]
    ){
        this.title = title;
        this.description = description;
        this.startTime = startTime;
        this.author = author;
        this.authorUID = authorUID;
        if(participants)
            this.participants = participants;
        if(roundWinners)
            this.roundWinners = roundWinners;
        if(matches)
            this.matches = matches;
        if(discussion)
            this.discussion = discussion;
        if(state)
            this.state = state;
        if(likes)
            this.likes = likes;
    }

    static saveTourney(title: string, description: string, startTime: string, author: string, authorUID: string){
        let newTourney = new Tourney(title, description, startTime, author, authorUID);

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

    like(tourneyId: string, uid: string){
        updateDoc(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter), {
            likes: arrayUnion(uid)
        });
    }

    remove_like(tourneyId: string, uid: string){
        updateDoc(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter), {
            likes: arrayRemove(uid)
        });
    }

    postMessage(tourneyId: string, m: Message){
        updateDoc(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter), {
            discussion: arrayUnion(m)
        });
    }

    createMatches(tourneyId: string){
        if(this.roundWinners.length == 1){
            updateDoc(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter), {
                state: TourneyState.FINISHED
            })
        }

        while(this.roundWinners.length > 1){
            this.matches.push(new Match(this.roundWinners.pop()!, this.roundWinners.pop()!));
        }

        updateDoc(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter), {
            roundWinners: this.roundWinners,
            matches: this.matches.map((m) => m.toPlaiObject())
        })
    }

    start(tourneyId: string){
        this.roundWinners=this.participants;

        this.createMatches(tourneyId);

        updateDoc(doc(db, TOURNAMENT_COLLECTION_PATH, tourneyId).withConverter(tourneyConverter), {
            state: TourneyState.COMMENCED
        })
    }
}

const tourneyConverter = {
    toFirestore: (tourney: Tourney) => {
        return {
            title: tourney.title,
            description: tourney.description,
            startTime: tourney.startTime,
            author: tourney.author,
            authorUID : tourney.authorUID,
            participants: tourney.participants,
            roundWinners: tourney.roundWinners,
            matches: tourney.matches,
            discussion: tourney.discussion,
            state: tourney.state,
            likes: tourney.likes
        };
    },
    fromFirestore: (snapshot: QueryDocumentSnapshot<DocumentData, DocumentData>, options: SnapshotOptions) => {
        const data = snapshot.data(options);
        data.matches = data.matches.map((m: Match) => new Match(m.p1uid, m.p2uid, m.p1points, m.p2points, m.settled));
        return new Tourney(data.title, data.description, data.startTime, data.author, data.authorUID, data.participants, data.roundWinners, data.matches, data.discussion, data.state, data.likes);
    }
}

let selectedTourney = $state<Tourney | null>(null);

export function getSelectedTourney(){
    return selectedTourney;
}

export function selectTourney(t: Tourney){
    if(selectedTourney?.state == TourneyState.PREPARING && t.state == TourneyState.COMMENCED){
        navigator.serviceWorker.ready
        .then((sw) => {
            sw.showNotification(t.title, {
                body: "Il torneo è iniziato"
            })
        })
    }
    selectedTourney = t;
}