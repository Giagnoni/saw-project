<script lang="ts">
    import { page } from "$app/state";
    import { onMount } from "svelte";
    import { getUserState } from "./authentication.svelte";
    import { createDB, postMedia } from "./posts.svelte";
    import { getSelectedTourney } from "./tournament.svelte";

    let newMessage = $state("");
    let loadedFile = $state<FileList>();

    let selectedTourney = $derived(getSelectedTourney());

    let user = $derived(getUserState());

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
                const media = await postMedia(loadedFile[0]);
                if (media){
                    selectedTourney!.postMessage(page.params.tourney_id!, {author: user.uid, content: media.outerHTML});
                    console.log("messaggio inviato: " + media.innerHTML);
                }else{
                    console.log("Nulla ritornato");
                }
            }else{
                console.log("Utente non autenticato");
            }
        }
    }

    onMount(() => createDB());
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