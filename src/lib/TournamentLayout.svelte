<script lang="ts">
    import { goto } from '$app/navigation';
    import { page } from '$app/state';

    interface NavigationButton{
        name: string;
        url: string;
    }

    let pageSections: NavigationButton[] = [
        {name: "Informazioni", url: "/" + page.params.tourney_id + "/home"},
        {name: "Partecipanti", url: "/" + page.params.tourney_id + "/participants"},
        {name: "Abbinamenti", url: "/" + page.params.tourney_id + "/pairings"},
        {name: "Discussione", url: "/" + page.params.tourney_id + "/discussion"}
    ];
</script>

{#snippet pageNavButton(pageSection: NavigationButton)}
    <button class="nav-button" onclick={() => goto(pageSection.url)}>
        {pageSection.name}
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

