<script lang="ts">
    import TournamentLayout from "#lib/TournamentLayout.svelte";
    import type { LayoutProps } from "./$types";

    let { children }: LayoutProps = $props();
</script>

<header>
    <TournamentLayout></TournamentLayout>
</header>

{@render children()}