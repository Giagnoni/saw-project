<script lang="ts">
    import { page } from "$app/state";
    import { onMount } from "svelte";
    import { getUserState } from "./authentication.svelte";
    import { createDB, postMedia } from "./posts.svelte";
    import { getSelectedTourney } from "./tournament.svelte";
    import ErrorDialog from "./ErrorDialog.svelte";
    import { clearError, getErrorState, setError } from "./error-dialog.svelte";

    let newMessage = $state("");
    let loadedFile = $state<FileList>();

    let selectedTourney = $derived(getSelectedTourney());

    let user = $derived(getUserState());
    let [eMessage, eState] = $derived(getErrorState());

    function htmlEscape(s: string){
        return s.includes("<");
    }

    function handleSubmit(evt: SubmitEvent){
        evt.preventDefault();

        if(htmlEscape(newMessage)){
            setError("Non includere '<'");
            return;
        }
        clearError();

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
    <ErrorDialog></ErrorDialog>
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