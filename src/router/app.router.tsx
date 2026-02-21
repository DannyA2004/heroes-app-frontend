import { createHashRouter, Navigate } from "react-router";
import { AdminLayout } from "@/admin/Layouts/AdminLayout";
import { AdminPage } from "@/admin/pages/AdminPage";
import { HeroesLayout } from "@/heroes/layouts/HeroesLayout";
import { HeroPage } from "@/heroes/pages/hero/HeroPage";
import { HomePage } from "@/heroes/pages/home/HomePage";
// import { SearchPage } from "@/heroes/pages/search/SearchPage";
import { lazy } from "react";


const SearchPage = lazy(() => import("@/heroes/pages/search/SearchPage"))

// export const approuter = createBrowserRouter([
export const approuter = createHashRouter([
    {
        path: "/",
        element: <HeroesLayout/>,
        children: [
            {
                index: true,
                element: <HomePage/>,
            },
            {
                path: "/heroes/:idSlug",
                element: <HeroPage/>,
            },
            {
                path: "/search",
                element: <SearchPage/>,
            },
        ],
    },
    {
        path: "/admin",
        element: <AdminLayout/>,
        children: [
            {
                index: true,
                element: <AdminPage/>
            }
        ]
    },
    {
        path: "/*",
        element: <Navigate to={"/"}/>,
    },
])