<script lang="ts">
    import { goto } from '$app/navigation';
    import { page } from '$app/state';

    class NavigationButton{
        name: string;
        url: string;
        constructor(name: string, url: string){
            this.name = name;
            this.url = url;
        }
    }

    let pageSections: NavigationButton[] = [
        new NavigationButton("Informazioni", "/" + page.params.tourney_id + "/home"),
        new NavigationButton("Partecipanti", "/" + page.params.tourney_id + "/participants"),
        new NavigationButton("Abbinamenti", "/" + page.params.tourney_id + "/pairings")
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

