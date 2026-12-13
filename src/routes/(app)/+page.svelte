<script lang="ts">
    import { logOut } from "#lib/authentication.svelte.ts";
    import { onMount } from "svelte";

    async function handleLogOut(event: Event){
        event.preventDefault();

        await logOut();
    }

    onMount(() => {
        
    })
</script>

<h1>Contenuto ricerca</h1>
<button onclick={() => {new Notification("Notificazione")}}>Notifica</button>

<style ></style>