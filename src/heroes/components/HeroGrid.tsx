import type { Hero } from "../types/hero.interface"
import { HeroGridCard } from "./HeroGridCard"

interface Props{
  heroData: Hero[];
}

export const HeroGrid = ({heroData}: Props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Hero Card 1 - Superman */}
          {heroData.map((data) =>(
           <HeroGridCard key={data.id} data={data}/>
          )
          )}
          
        </div>
  )
}
