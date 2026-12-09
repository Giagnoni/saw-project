<script lang="ts">
    import { goto } from "$app/navigation";
    import { getUserState, signIn, signInWithGoogle } from "./authentication.svelte";
    import ErrorDialog from "./ErrorDialog.svelte";

    let showPassword = $state.raw(false);
    let passwordInputType = $derived(showPassword ? "text" : "password");

    let email = $state("");
    let password = $state("");

    let [user, logState] = $derived(getUserState());

    function handleSubmit(event: SubmitEvent){
        event.preventDefault();

        signIn(email, password)

        if(logState){
            goto("/");
        }
    }

    function handleGoogleLogin(event: MouseEvent){
        event.preventDefault();

        signInWithGoogle();

        if(logState){
            goto("/");
        }
    }
</script>

<div class="auth_form">
    <ErrorDialog></ErrorDialog>
    <form onsubmit={handleSubmit}>
        <label>
            Email: <input type="email" bind:value={email} placeholder="Email" required>
        </label>
        <label>
            Password: <input class="password" bind:value={password} type={passwordInputType} placeholder="Password" required>
        </label>
        <label class="hide-password">
            <input class="hide-password" type="checkbox" bind:checked={showPassword}>
            Mostra password
        </label>
        <button type="submit">Log in</button>
    </form>
    <button onclick={(e) => handleGoogleLogin(e)}>Accedi con google</button>
    <p>
        Non hai un account? <a href="/signup">Registrati</a>
    </p>
</div>

<style>
    .auth_form{
        background-color: cadetblue;
        margin: 0;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        form{
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 10px;
            padding: 5%;
            background-color: whitesmoke;

            
        }
    }

    .hide-password{
        align-self: flex-start;
    }
</style>