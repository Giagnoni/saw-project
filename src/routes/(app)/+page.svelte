<script lang="ts">
    import { logOut } from "#lib/authentication.svelte.ts";

    async function handleLogOut(event: Event){
        event.preventDefault();

        await logOut();
    }
</script>

<h1>Contenuto ricerca</h1>
<button onclick={() => {new Notification("Notificazione")}}>Notifica</button>

<style ></style>