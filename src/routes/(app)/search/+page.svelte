<script lang="ts">
    import Search from "#lib/Search.svelte";
    import type { PageProps } from "../$types";

    let { data }: PageProps = $props();
</script>

<Search data={data}></Search>