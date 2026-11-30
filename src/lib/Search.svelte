<script lang="ts">
    import Thumbnail from "./Thumbnail.svelte";

    let { data } = $props();
</script>

<div class="search-result">
        {#await data.tournaments}
            Caricamento
        {:then result} 
            <ul>
                {#each result.docs as tourney}
                    <li>
                        <Thumbnail title={tourney.data().title} author={tourney.data().author}></Thumbnail>
                    </li>
                {/each}
            </ul>
        {:catch error}
            Nessun torneo trovato
        {/await}
</div>

<style>
    .search-result ul{
        list-style: none;
        padding: 0;
        margin: 10px;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        align-content: flex-start;
        justify-content: flex-start;
        align-items: flex-start;
        li{
            margin: 10px;
        }
    }
</style>