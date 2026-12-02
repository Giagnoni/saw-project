<script lang="ts">
    import { getSelectedTourney } from "./tournament.svelte";

    let selectedTourney = $derived(getSelectedTourney());
</script>

<ul>
    {#each selectedTourney?.participants as participant}
        <li>
            {participant}
        </li>
    {/each}
</ul>