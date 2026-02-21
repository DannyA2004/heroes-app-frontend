import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { SearchControls } from "./ui/SearchControls"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"
import { useQuery } from "@tanstack/react-query"
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action"
import { useSearchParams } from "react-router"
import { HeroGrid } from "@/heroes/components/HeroGrid"

export const SearchPage = () => {

  const [searchParams] = useSearchParams();

  const name = searchParams.get("name") ?? undefined

  const strength = searchParams.get("strength") ?? undefined

  const {data: heroes = []} = useQuery({
        queryKey: ["search", {name, strength}],
        queryFn: () => searchHeroesAction({name, strength}),
        staleTime: 1000 * 60 * 5,
        });
  return (
    <>
      <CustomJumbotron title="SuperHero Universe" description="Discover, explore, and manage your favorite superheroes and villains"/>
      <CustomBreadCrumbs currentPage="Superhero Searcher" 
        breadCrumbs={[
          // {label: "SuperHeroes", to: "/"},
        ]}
      />
      <HeroStats/>
      <SearchControls/>

      <HeroGrid heroData={heroes}/>
      
    </>
  )
}

export default SearchPage
