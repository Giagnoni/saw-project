<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import logout from '#lib/assets/logout.svg'
    import { getUserState, logOut } from '#lib/authentication.svelte.ts';
    import type { NavigationButton } from '#lib/nav.svelte.ts';
    import { getUserInfo } from '#lib/user-info.svelte.ts';
    import { goto } from '$app/navigation';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	
	let user = $derived(getUserState());

	let queryTypes: NavigationButton[] = [
		{name: "Esplora", url: "/search"},
		{name: "Crea torneo", url: "/create-tourney", needsAuth: true},
		{name: "Impostazioni", url: "/settings", needsAuth: true}
	]
</script>

{#snippet queryButton(b: NavigationButton)}
	{#if !b.needsAuth || user}
		<button class="query-button" onclick={() => goto(b.url)}>{b.name}</button>
	{/if}
{/snippet}

<svelte:head>
	<title>Tornazzi</title>
	<link rel="icon" href={favicon} />
	<link rel="manifest" type="application/manifest+json" href="/app.webmanifest" />
</svelte:head>

<div class="app">
	<header>
		<div class="site-logo" onclick={() => goto("/")}>
			<img class="icon" src={favicon} alt="">
			<h3>Tornazzi</h3>
		</div>

		<div class="auth">
			{#if user}
				{#await getUserInfo(user.uid) then doc}
					{#if doc.exists()}
						<p>Bentornato
							<span onclick={() => goto("/u/" + user.uid)}>{doc.data().name}</span>
						</p>
						<button onclick={logOut}>
							<img class="icon" src={logout} alt="Esci">
						</button>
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
		min-height: 100vh;
    	flex-direction: column;
    	justify-content: flex-start;
    	align-content: flex-start;
    	align-items: flex-start;
    	flex-wrap: wrap;
		background-color:coral;
	}

	.app header{
		width: 100%;
		height: 10vh;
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
		height: fit-content;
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

	.icon{
		height: 40px;
	}

	.site-logo{
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
	}

	.auth{
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
	}
</style>
