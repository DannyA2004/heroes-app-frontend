import { heroAPi } from "../api/hero.api";
import type { Hero } from "../types/hero.interface";

interface Options {
    name?: string,
    team?: string,
    category?: string,
    universe?: string,
    status?: string,
    strength?: string
}

const VITE_API_URL = import.meta.env.VITE_API_URL;

export const searchHeroesAction = async({name, team, category, universe, status, strength}: Options)  => {

    if (!name && !team && !category && !universe && !status && ! strength){
        return []
    }
    const {data} = await heroAPi.get<Hero[]>(`/Search`, {
        params: {
            name,
            team,
            category,
            universe,
            status,
            strength
        }
    });
    return data.map(hero => ({
        ...hero,
        image: `${VITE_API_URL}/images/${hero.image}` 
    }))
}