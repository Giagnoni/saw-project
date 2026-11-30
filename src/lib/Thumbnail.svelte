<script>
    import { goto } from "$app/navigation";

    let { title = "title", author = "user" } = $props();
</script>

<div>
    <button onclick={() => goto("/tourney-home")}>
        <article class="thumbnail">
            <h3>{title}</h3>
            <h5>Creato da {author}</h5>
        </article>
    </button>
</div>

<style>
    .thumbnail{
        background-color: mediumpurple;
        padding: 10px;
        h5{
            background-color: antiquewhite;
        }
    }
</style>