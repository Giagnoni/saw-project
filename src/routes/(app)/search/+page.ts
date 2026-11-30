import { Tourney } from '#lib/tournament.svelte.ts'
import type { PageLoad } from './$types'

export const load: PageLoad = () => {
    return {tournaments: Tourney.getTournaments()}
}