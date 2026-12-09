import { Tourney } from "#lib/tournament.svelte.ts";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = ({params}) => {
    Tourney.tourneySearch(params.tourney_id)
}