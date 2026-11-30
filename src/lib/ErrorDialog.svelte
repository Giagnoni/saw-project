<script lang="ts">
    import { getErrorState } from "./error-dialog.svelte.ts";
    
    let [eMessage, eState] = $derived(getErrorState());
</script>

{#if eState}
    <div>
        <p class="error-dialog">
            {eMessage}
        </p>
    </div>
{/if}

<style>
    div{
        align-self: start;
        margin-left: 20%;
        width: 60%;

        .error-dialog{
            padding: 10px;
            background-color: red;
            text-align: center;
        }
    }
</style>