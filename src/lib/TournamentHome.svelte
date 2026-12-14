<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import { getUserState } from "./authentication.svelte";
    import { getSelectedTourney, TourneyState } from "./tournament.svelte";
    import share from '#lib/assets/share.svg'
    import likeSvg from '#lib/assets/liked.svg'
    import notLiked from '#lib/assets/not-liked.svg'

    let selectedTourney = $derived(getSelectedTourney());
    let user = $derived(getUserState());
    
    let subscribed = $state(user ? selectedTourney?.participants.includes(user.uid) : false);
    let liked = $state(user!.uid in selectedTourney!.likes);

    function subscription(){
        if(user){
            selectedTourney?.subscribe(page.params.tourney_id! ,user.uid);
            subscribed = true;
            console.log("Iscrizione avvenuta")
        }else{
            goto("/login");
        }
    }

    function handleLike(){
        if(liked){
            selectedTourney?.remove_like(page.params.tourney_id!, user!.uid);
            liked=false;
        }else{
            selectedTourney?.like(page.params.tourney_id!, user!.uid);
            liked=true;
        }
    }

    async function postOnCalendar(){
        const response = await fetch("https://www.googleapis.com/calendar/v3/calendars/primary/events", {
            method: "POST",
            headers: {
                'Authorization': 'Bearer ' + sessionStorage.getItem("google-access-token"),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                start: {
                    dateTime: new Date(selectedTourney!.startTime).toISOString(),
                    timeZone: "Europe/Rome"
                },
                end: {
                    dateTime: new Date(selectedTourney!.startTime).toISOString(),
                    timeZone: "Europe/Rome"
                }
            })
        })

        const message = await response.text();
        console.log("Risposta: " + message);
    }
</script>

<div>
    <header>
        <article>
            <h2>{selectedTourney?.title}</h2>
            <h4 onclick={() => goto("/u/" + selectedTourney?.authorUID)}>{selectedTourney?.author}</h4>
        </article>
        <button onclick={() => navigator.share({url: ""})}>
            <img class="icon" src={share} alt="Condividi">
        </button>
    </header>
    <article>
        {selectedTourney?.description}
    </article>
    {#if subscribed}
        <div>Iscritto</div>
        {#if sessionStorage.getItem("google-access-token")}
            <button onclick={postOnCalendar}>Aggiungi al calendario</button>
        {/if}
    {:else}
        {#if selectedTourney?.state == TourneyState.PREPARING}
        <button onclick={subscription}>Iscriviti</button>
        {/if}
    {/if}
    {#if user}
        <button onclick={handleLike}>
            {#if liked}
                <img class="icon" src={likeSvg} alt="liked">
            {:else}
                <img class="icon" src={notLiked} alt="not liked">
            {/if}
        </button>
    {/if}
    {#if user?.uid == selectedTourney?.authorUID && selectedTourney?.participants.length! >= 2 && selectedTourney?.state == TourneyState.PREPARING}
        <button class="start-button" onclick={() => selectedTourney?.start(page.params.tourney_id!)}>Start</button>
    {/if}
</div>

<style>
    .icon{
        height: 40px;
    }

    header{
        display: flex;
        justify-content: space-between;
        flex-direction: row;
        flex-wrap: wrap;
        article{
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
        }
    }
</style>