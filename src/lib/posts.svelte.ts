import { supabase } from "./init-supabase.svelte";

const MEDIA_IDB = "media_for_supabase";
const OBJ_STORE = "media";
const SUPABASE_STORAGE_NAME = "Discussionistica";

let idb: IDBDatabase;
export function createDB(){
    const r = window.indexedDB.open(MEDIA_IDB);
    r.onsuccess = () => {
        idb = r.result;
    }

    r.onupgradeneeded = () => {
        idb = r.result;
        
        idb.createObjectStore(OBJ_STORE, { autoIncrement: true });
    }

    r.onerror = () => {
        console.log("Errore nell'accesso all'indexedDB");
    }
}

export function postMedia(loadedFile: File): HTMLElement | null {
    if(navigator.onLine){
        supabase.storage
        .from(SUPABASE_STORAGE_NAME)
        .upload(loadedFile.name, loadedFile)
        .then(( { data, error} ) => {
            if(error){
                console.log(error.message);
            }else{
                console.log(data.fullPath + " " + data.id + " " + data.path);
                
                const image = document.createElement("img");
                image.src = "https://ovdwuemkwxnzujxjzsza.supabase.co/storage/v1/object/public/" + data.fullPath;
                return image;
            }
        })        
    }else{

        const addRequest = idb.transaction(OBJ_STORE, "readwrite").objectStore(OBJ_STORE).add(loadedFile);
        addRequest.onsuccess = () => {
            console.log("Memorizzato offline");
        }

        addRequest.onerror = () => {
            console.log("Errore nella memorizzazione");
        }

        const image = document.createElement("img");
        image.src = "https://ovdwuemkwxnzujxjzsza.supabase.co/storage/v1/object/public/" + SUPABASE_STORAGE_NAME + "/" + loadedFile.name;
        return image;
    }

    return null
}

window.addEventListener("online", () => {
    const cursorRequest = idb.transaction(OBJ_STORE, "readwrite").objectStore(OBJ_STORE).openCursor();
    cursorRequest.onsuccess = () => {
        const cursor = cursorRequest.result;

        if(cursor){
            supabase.storage
            .from(SUPABASE_STORAGE_NAME)
            .upload(cursor.value.name, cursor.value)
            .then(({ data, error }) => {
                if(error){
                    console.log("Errore in invio");
                }else{
                    console.log("Media caricato da indexedDB");
                    const removeRequest = idb.transaction(OBJ_STORE).objectStore(OBJ_STORE).delete(cursor.key);

                    removeRequest.onerror = () => {
                        console.log("Errore nella cancellazione");
                    }
                }
            })

            cursor.continue();
        }else{
            console.log("File caricati");
        }
    }

    cursorRequest.onerror = () => {
        console.log("Errore nell'apertura del cursor");
    }
})