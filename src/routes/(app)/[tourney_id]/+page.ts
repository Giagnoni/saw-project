import { goto } from "$app/navigation";
import type { PageLoad } from "./$types";

export const load: PageLoad = ({ url }) => {
    goto(url.pathname + "/home");
    
    
}