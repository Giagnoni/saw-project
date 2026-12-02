<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import { getUserState } from "./authentication.svelte";
    import { getSelectedTourney } from "./tournament.svelte";

    let selectedTourney = $derived(getSelectedTourney());
    let [user] = $derived(getUserState());

    let subscribed = $state(user ? selectedTourney?.participants.includes(user.uid) : false);

    function subscription(){
        if(user){
            selectedTourney?.subscribe(page.params.tourney_id! ,user.uid);
            subscribed = true;
            console.log("Iscrizione avvenuta")
        }else{
            goto("/login");
        }
    }
</script>

<div>
    <header>
        <h2>{selectedTourney?.title}</h2>
    </header>
    <article>
        {selectedTourney?.description}
    </article>
    {#if subscribed}
        <div>Iscritto</div>
    {:else}
        <button onclick={subscription}>Iscriviti</button>
    {/if}
</div>