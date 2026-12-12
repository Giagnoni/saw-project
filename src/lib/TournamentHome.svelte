<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import { getGoogleAccessToken, getUserState } from "./authentication.svelte";
    import { getSelectedTourney, TourneyState } from "./tournament.svelte";

    let selectedTourney = $derived(getSelectedTourney());
    let [user] = $derived(getUserState());
    let googleAccessToken = $derived(getGoogleAccessToken());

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
        <h2>{selectedTourney?.title}</h2>
    </header>
    <article>
        {selectedTourney?.description}
    </article>
    {#if subscribed}
        <div>Iscritto</div>
        <button onclick={postOnCalendar}>Aggiungi al calendario</button>
    {:else}
        <button onclick={subscription}>Iscriviti</button>
    {/if}
    {#if user?.uid == selectedTourney?.authorUID && selectedTourney?.participants.length! >= 2 && selectedTourney?.state == TourneyState.PREPARING}
        <button class="start-button" onclick={() => selectedTourney?.start(page.params.tourney_id!)}>Start</button>
    {/if}
</div>