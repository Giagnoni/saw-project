<script lang="ts">
    import { goto } from "$app/navigation";
    import { deleteAccount, getErrorState, passwordEqual, profileUpdate, signUp } from "./authentication.svelte";
    import ErrorDialog from "./ErrorDialog.svelte";

    let username = $state("");
    let email = $state("");
    let password = $state("");
    let repeatedPassword = $state("");

    async function handleSubmit(event: SubmitEvent){
        event.preventDefault();

        if(passwordEqual(password, repeatedPassword)){
            signUp(email, password)
            .then(() => {
                console.log("then fuori")
                profileUpdate(username)
                .finally(() => {
                    goto("/");
                })
            })
        }
    }
</script>

<div class="auth-form">
    <ErrorDialog></ErrorDialog>
    <form onsubmit={handleSubmit}>
        <label>
            Nome utente: <input class="username" bind:value={username} type="text" placeholder="Nome" required>
        </label>
        <label>
            Email: <input class="email" bind:value={email} type="email" placeholder="Email" required>
        </label>
        <label>
            Password: <input class="password" bind:value={password} type="password" placeholder="Password" required>
        </label>
        <label>
            Ripeti password: <input class="password" bind:value={repeatedPassword} type="password" placeholder="Password" required>
        </label>
        <button type="submit">Registrati</button>
    </form>
    <p>
        Hai già un account? <a href="/login">Accedi</a>
    </p>
</div>

<style>
    .auth-form{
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
</style>