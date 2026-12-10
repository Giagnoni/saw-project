import { getUserInfo } from "#lib/user-info.svelte.ts";
import { redirect } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({params}) => {
    //getUserInfo(params.user_id)
    //.then((doc) => {
    //    return {
    //        uInfo: doc
    //    };
    //})
    //.catch((error) => {
    //    redirect(500, "/");
    //})

    const uInfo = await getUserInfo(params.user_id);

    if(uInfo.exists()){
        return {uInfo: uInfo};
    }else{
        redirect(500, "/");
    }
}