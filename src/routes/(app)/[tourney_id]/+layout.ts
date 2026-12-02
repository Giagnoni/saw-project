import { selectTourney, Tourney } from "#lib/tournament.svelte.ts";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = ({params}) => {
    Tourney.getTournament(params.tourney_id)
    .then((t) => {
        if(t.exists())
            selectTourney(t.data());
    }); 
}