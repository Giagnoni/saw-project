<script lang="ts">
    import { onMount } from "svelte";
    import { getUserState } from "./authentication.svelte";
    import { goto } from "$app/navigation";
    import { updateUserInfo } from "./user-info.svelte";

    let name = $state("");
    let hideWins = $state(false);

    let user = $derived(getUserState());

    function handleSubmit(){
        if(user){
            updateUserInfo(user.uid, name, !hideWins)
        }else{
            goto("/login");
        }
    }
</script>

<div>
    <form onsubmit={handleSubmit}>
        <label>
            Nome: <input bind:value={name}>
        </label>
        <label>
            Mostra vittorie <input type="checkbox" bind:checked={hideWins}>
        </label>
        <button type="submit">Salva</button>
    </form>
</div>