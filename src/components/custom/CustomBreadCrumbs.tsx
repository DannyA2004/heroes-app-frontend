import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SlashIcon } from "lucide-react"
import React from "react";
import { Link } from "react-router"


interface BreadCrumb {
  label: string;
  to: string;
}

interface Props {
  currentPage: string;
  breadCrumbs?: BreadCrumb[]
}
export const CustomBreadCrumbs = ({ currentPage, breadCrumbs = [] }: Props) => {
  return (
    <Breadcrumb className="my-5">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>

        {breadCrumbs.map((crumb) => (
          // Usamos un Fragment de React (<> </>) en lugar de un <div> para no romper el HTML
          <React.Fragment key={crumb.label}>
            <BreadcrumbSeparator>
              <SlashIcon />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to={crumb.to}>{crumb.label}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
          </React.Fragment>
        ))}

        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>
        
        <BreadcrumbItem>
          {/* Cambié BreadcrumbLink por BreadcrumbPage si es la página actual, 
              o simplemente un span, ya que no debería ser un link a sí misma */}
          <span className="font-normal text-black">{currentPage}</span>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};