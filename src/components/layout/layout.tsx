import * as React from 'react'
import { AppSidebar } from "../app-sidebar";

import { SidebarInset, SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import { Separator } from "../ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "../ui/breadcrumb";
import { ThemeToggle } from '../theme-toggle';

interface BreadcrumbProps {
  name: string,
  target: string
}

interface LayoutProps {
  children: React.ReactNode
  breadcrumbs?: BreadcrumbProps[]
}

export const Layout = ({children, breadcrumbs = []}: LayoutProps) => {
  return (
    <SidebarProvider>
      <AppSidebar className='dark:border-[#2c2930]' />
      <SidebarInset>
        <header className='flex h-16 shrink-0 items-center gap-2 transition-[width, height] ease-linear group-has-data[collapsible=icon]/sidebar-wrapper:h-12'>
         <div className='flex items-center w-full justify-between px-4'>
         <div className='flex items-center gap-2'>
          <SidebarTrigger className='-ml-1'/>
          <Separator
           orientation='vertical'
           className='mr-2 data-[orientation=vertical]:h-4'
          />
          {
            breadcrumbs.length > 0 && (
              <Breadcrumb>
               <BreadcrumbList>
                {
                  breadcrumbs.map((item, index) => (
                   <BreadcrumbItem key={index}>
                      {
                        index < breadcrumbs.length - 1 ? (
                          <>
                           <BreadcrumbLink href={item.target}>
                            {item.name}
                           </BreadcrumbLink>
                           <BreadcrumbSeparator />
                          </>
                        ) : (
                          <BreadcrumbPage>{item.name}</BreadcrumbPage>
                        )
                      }
                    </BreadcrumbItem>
                  ))
                }
               </BreadcrumbList>
              </Breadcrumb>
            )
          }
          </div>
          <ThemeToggle />
         </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}