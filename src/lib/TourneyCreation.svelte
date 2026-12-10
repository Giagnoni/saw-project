<script lang="ts">
    import { goto } from '$app/navigation';
    import { getUserState } from './authentication.svelte';
    import { clearError, setError } from './error-dialog.svelte';
    import ErrorDialog from './ErrorDialog.svelte';
    import { Tourney } from './tournament.svelte'

    let title = $state("");
    let description = $state("");
    let startTime = $state("");

    let [user, logState] = $derived(getUserState());

    function createTourney(evt: SubmitEvent){
        evt.preventDefault();

        if(user?.displayName){
            Tourney.saveTourney(title, description, startTime, user.displayName, user.uid);

            clearError();
        }else{
            setError("Devi impostare un nome per il tuo account per poter postare");
        }

        goto("/");
    }
</script>

<div>
    <form class="tourney-form" onsubmit={createTourney}>
        <ErrorDialog></ErrorDialog>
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
</div>