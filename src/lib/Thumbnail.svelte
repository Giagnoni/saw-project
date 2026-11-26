<script>
    import { goto } from "$app/navigation";
</script>
<div>
    <button onclick={() => goto("/tourney-home")}>
        <article class="thumbnail">
            <h3>Titolo torneo</h3>
            <h5>Creato da</h5>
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