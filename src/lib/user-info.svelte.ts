import { addDoc, collection, doc, getDoc, QueryDocumentSnapshot, type DocumentData, type SnapshotOptions } from "firebase/firestore";
import { db } from "./init-firebase.svelte";
import { snapshot } from "$app/navigation";

const USER_INFO_COLLECTION_PATH: string = "users";

export interface UserInfo{
    name: string;
    wins: number;
    likes: string[];
    hideWins: boolean;
}

export async function createUserInfo(username: string, uid: string){
    await addDoc(collection(db, USER_INFO_COLLECTION_PATH, uid), {
        name: username,
        wins: 0,
        likes: [],
        hideWins: false
    })
}

export function getUserInfo(uid: string){
    return getDoc(doc(db, USER_INFO_COLLECTION_PATH, uid).withConverter(userInfoConverter))
}

const userInfoConverter = {
    toFirestore: (uInfo: UserInfo) => {
        return {
            name: uInfo.name,
            wins: uInfo.wins,
            likes: uInfo.likes,
            hideWins: uInfo.hideWins,
        }
    },
    fromFirestore: (snapshot: QueryDocumentSnapshot<DocumentData, DocumentData>, options: SnapshotOptions) => {
        const data = snapshot.data(options);

        let doc: UserInfo = {
            name: data.name,
            wins: data.wins,
            likes: data.likes,
            hideWins: data.hideWins
        }
        return doc;
    }
}