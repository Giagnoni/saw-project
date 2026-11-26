<script lang="ts">
    import Thumbnail from "./Thumbnail.svelte";
</script>

<div class="search-result">
    <ul>
        <li>
            <Thumbnail></Thumbnail>
        </li>
        <li>
            <Thumbnail></Thumbnail>
        </li>
        <li>
            <Thumbnail></Thumbnail>
        </li>
        <li>
            <Thumbnail></Thumbnail>
        </li>
        <li>
            <Thumbnail></Thumbnail>
        </li>
        <li>
            <Thumbnail></Thumbnail>
        </li>
        <li>
            <Thumbnail></Thumbnail>
        </li>
    </ul>
</div>

<style>
    .search-result ul{
        list-style: none;
        padding: 0;
        margin: 10px;
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        align-content: flex-start;
        justify-content: flex-start;
        align-items: flex-start;
        li{
            margin: 10px;
        }
    }
</style>