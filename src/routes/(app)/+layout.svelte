<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
    import { getUserState, logOut } from '#lib/authentication.svelte.ts';
    import { getUserInfo } from '#lib/user-info.svelte.ts';
    import { goto } from '$app/navigation';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	
	let user = $derived(getUserState());

	let queryTypes: string[] = ["Esplora", "Tornei passati", "A cui partecipi", "Tuoi tornei"];
</script>

{#snippet queryButton(label: string)}
	<button class="query-button" onclick={() => goto("/search")}>{label}</button>
{/snippet}

<svelte:head>
	<title>Titolo app</title>
	<link rel="icon" href={favicon} />
	<link rel="manifest" type="application/manifest+json" href="/app.webmanifest" />
</svelte:head>

<div class="app">
	<header>
		<div class="site-logo">Logo app</div>

		<div class=function-buttons>
			{#if user}
				{#await getUserInfo(user.uid) then doc}
					{#if doc.exists()}
						<p>Bentornato
							<span onclick={() => goto("/u/" + user.uid)}>{doc.data().name}</span>
						</p>
						<button onclick={() => goto("/u/settings")}>Impostazioni</button>
						<button onclick={() => goto("/create-tourney")}>Crea torneo</button>
						<button onclick={logOut}>Esci</button>
					{/if}
				{/await}
			{:else}
				<a href="/login">Accedi</a>
			{/if}
		</div>
	</header>
	<div class="navigation">
		<div class="nav-bar">
			<ul>
				{#each queryTypes as qType}
					<li>{@render queryButton(qType)}</li>
				{/each}
			</ul>
		</div>
		<div class="page-content">
			{@render children()}
		</div>
	</div>
</div>



<style>
	.app{
		display: flex;
    	flex-direction: column;
    	justify-content: flex-start;
    	align-content: flex-start;
    	align-items: flex-start;
    	flex-wrap: wrap;
	}

	.app header{
		width: 100%;
		height: 10%;
    	display: flex;
    	flex-direction: row;
    	justify-content: space-between;
		border-bottom: 1px solid black;
	}

	.app ul{
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.navigation{
		width: 100%;
		display: flex;
    	flex-direction: row;
    	align-content: flex-start;
    	justify-content: flex-start;
    	align-items: flex-start;
	}

	.query-button{
		width: stretch;
		border: 0px;
	}

	.page-content{
		border-left: 1px solid black;
		width: 100%
	}
</style>
