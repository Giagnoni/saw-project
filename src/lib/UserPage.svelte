<script lang="ts">
    import type { PageProps } from "../routes/u/[user_id]/$types";
    import { getUserState } from "./authentication.svelte";
    import type { UserInfo } from "./user-info.svelte";

    let { data }: PageProps = $props();
    let user = $derived(getUserState());

    let uInfo: UserInfo = data.uInfo.data();
</script>

<div>
    <h1>{uInfo.name}</h1>
    {#if !uInfo.hideWins || data.uInfo.id == user?.uid}
        <h3>Totale vittorie: {uInfo.wins}</h3>
    {/if}
</div>