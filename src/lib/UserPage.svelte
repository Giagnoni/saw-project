<script lang="ts">
    import type { PageProps } from "../routes/u/[user_id]/$types";
    import type { UserInfo } from "./user-info.svelte";

    let { data }: PageProps = $props();

    let uInfo: UserInfo = data.uInfo.data();
</script>

<div>
    <h1>{uInfo.name}</h1>
    <h3>Totale vittorie: {uInfo.wins}</h3>
</div>