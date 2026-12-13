import { getUserInfo } from "#lib/user-info.svelte.ts";
import { redirect } from "@sveltejs/kit";
import type { PageLoad } from './$types';

export const load: PageLoad = async ({params}) => {
    const uInfo = await getUserInfo(params.user_id);

    if(uInfo.exists()){
        return {uInfo: uInfo};
    }else{
        redirect(500, "/");
    }
}