let errorMessage = $state("");
let errorState = $derived(errorMessage !== "");

export function setError(message: string){
    errorMessage = message;
}

export function clearError(){
    setError("");
}

export function getErrorState(): [string, boolean]{
    return [errorMessage, errorState];
}