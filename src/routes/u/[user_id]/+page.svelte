<script lang="ts">
    import type { UserInfo } from "#lib/user-info.svelte.ts";
    import UserPage from "#lib/UserPage.svelte";
    import type { PageProps } from "./$types";

    let { data, params }: PageProps = $props();
</script>

<UserPage data={data} params={params}></UserPage>