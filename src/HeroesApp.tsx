import { RouterProvider } from "react-router"
import { approuter } from "./router/app.router"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import { FavoriteHeroProvider } from "./heroes/context/FavoriteHeroContext"

export const HeroesApp = () => {
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      <FavoriteHeroProvider>
        <RouterProvider router={approuter}/>
        <ReactQueryDevtools initialIsOpen={false} />
      </FavoriteHeroProvider>
    </QueryClientProvider>
  )
}
