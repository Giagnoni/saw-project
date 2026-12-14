<script lang="ts">
    import { goto } from "$app/navigation";
    import type { Tourney } from "./tournament.svelte";

    let { tourney, id }: {tourney: Tourney, id: string} = $props();
</script>

<div>
    <button onclick={() => goto("/" + id)}>
        <article class="thumbnail">
            <h3>{tourney.title}</h3>
            <h5>
                Creato da {tourney.author}
            </h5>
        </article>
    </button>
</div>

<style>
    .thumbnail{
        background-color: mediumpurple;
        padding: 10px;
        h5{
            background-color: antiquewhite;
        }
    }
</style>