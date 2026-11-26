<script lang="ts">
    let pageSections: string[] = ["Informazioni", "Partecipanti", "Abbinamenti"];
</script>

{#snippet pageNavButton(pageSection: string)}
    <button class="nav-button">
        {pageSection}
    </button>
{/snippet}

<div class="tourney-page">
    <div class="tournament-navigation">
        <ul>
            {#each pageSections as section}
                <li>
                    {@render pageNavButton(section)}
                </li>
            {/each}
        </ul>
    </div>
</div>

<style>
    .tournament-navigation ul{
        list-style: none;
		padding: 0;
		margin: 0;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: flex-start;
        align-items: flex-start;
    }

    .nav-button{
        width: 100px;
		border: 0px;
    }
</style>

