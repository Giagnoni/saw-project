<script lang="ts">
    import { page } from "$app/state";
    import { getUserState } from "./authentication.svelte";
    import { supabase } from "./init-supabase.svelte";
    import { getSelectedTourney } from "./tournament.svelte";

    let newMessage = $state("");
    let loadedFile = $state<FileList>();

    let selectedTourney = $derived(getSelectedTourney());

    let [user, logState] = $derived(getUserState());

    function handleSubmit(evt: SubmitEvent){
        evt.preventDefault();

        if(user){
            selectedTourney!.postMessage(page.params.tourney_id!, {author: user.uid, content: newMessage});
            console.log("messaggio inviato");
        }else{
            console.log("Utente non autenticato");
        }
    }

    async function handleFile(){
        if(loadedFile){

            if(user){
                const { data, error } = await supabase.storage
                .from("Discussionistica")
                .upload(loadedFile[0].name, loadedFile[0])

                if(error){
                    console.log(error.message);
                }else{
                    console.log(data.fullPath + " " + data.id + " " + data.path);
                    
                    const image = document.createElement("img");
                    image.src = "https://ovdwuemkwxnzujxjzsza.supabase.co/storage/v1/object/public/" + data.fullPath;
                    selectedTourney!.postMessage(page.params.tourney_id!, {author: user.uid, content: image.outerHTML});
                    console.log("messaggio inviato: " + image.innerHTML);
                }
            }else{
                console.log("Utente non autenticato");
            }
        }
    }
</script>

<div>
    <form class="writing" onsubmit={handleSubmit}>
        <input bind:value={newMessage} required>
        <button type="submit">Scrivi</button>
        <input bind:files={loadedFile} type="file" accept=".png,.jpg,.mp4">
        <button onclick={handleFile}>Carica</button>
    </form>
    <ol class="messages">
        {#each selectedTourney?.discussion as m}
            <li>{m.author}: {@html m.content}</li>
        {/each}
    </ol>
</div>