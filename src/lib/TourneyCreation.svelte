<script lang="ts">
    import { goto } from '$app/navigation';
    import { getUserState } from './authentication.svelte';
    import { clearError, setError } from './error-dialog.svelte';
    import ErrorDialog from './ErrorDialog.svelte';
    import { Tourney } from './tournament.svelte'
    import { getUserInfo } from './user-info.svelte';

    let title = $state("");
    let description = $state("");
    let startTime = $state("");

    let user = $derived(getUserState());

    function createTourney(evt: SubmitEvent, author: string, uid: string){
        evt.preventDefault();
        
        Tourney.saveTourney(title, description, startTime, author, uid);

        clearError();
        goto("/");
    }
</script>

<div>
    <ErrorDialog></ErrorDialog>
    {#if user}
        {#await getUserInfo(user?.uid) then uInfo}
            {#if uInfo.exists()}
                <form class="tourney-form" onsubmit={(evt) => createTourney(evt, uInfo.data().name, user.uid)}>
                    <label>
                        Titolo: <input class="title" bind:value={title}>
                    </label>
                    <label>
                        Descrizione: <input class="description" bind:value={description}>
                    </label>
                    <label>
                        Data: <input type="datetime-local" class="start-date" bind:value={startTime}>
                    </label>
                    <button type="submit">Crea</button>
                </form>
            {/if}
        {/await}
    {/if}
    
</div>