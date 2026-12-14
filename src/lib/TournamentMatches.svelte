<script lang="ts">
    import { page } from "$app/state";
    import { getUserState } from "./authentication.svelte";
    import { getSelectedTourney, Match, TourneyState } from "./tournament.svelte";

    let selectedTourney = $derived(getSelectedTourney());
    let user = $derived(getUserState());

    function handleConfirm(m: Match){
        selectedTourney?.roundWinners.push(m.settle());

        if(selectedTourney?.roundWinners.length == selectedTourney?.matches.length){
            selectedTourney?.createMatches(page.params.tourney_id!);
        }
    }
</script>

<div>
    <ul>
        {#if selectedTourney?.state == TourneyState.PREPARING}
            <p>Il torneo deve ancora iniziare</p>
        {:else if selectedTourney?.state == TourneyState.COMMENCED}
            {#each selectedTourney?.matches as match}
                <article>
                    {#if selectedTourney.authorUID == user?.uid && !match.settled}
                        <span>
                            <label>
                                {match.p1uid} <input type="number" bind:value={match.p1points}>
                            </label>
                            -
                            <label>
                                <input type=number bind:value={match.p2points}> {match.p2uid}
                            </label>
                        </span>
                        <button onclick={() => handleConfirm(match)}>Conferma</button>
                    {:else}
                        <span>
                            {match.p1uid} {match.p1points} - {match.p2points} {match.p2uid}
                        </span>
                    {/if}
                </article>
            {/each}
        {:else if selectedTourney?.state == TourneyState.FINISHED}
            {selectedTourney.roundWinners[0]} è il vincitore
        {/if}
    </ul>
    
</div>