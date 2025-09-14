'use client'

import { usePathname } from "next/navigation"
import { ChevronRight, type LucideIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from "./ui/collapsible"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton
} from "./ui/sidebar"
import { cn } from "@/lib/utils"


export const NavMain = ({
  items
}: {
  items: {
    title: string,
    url: string,
    icon?: LucideIcon,
    isActive?: boolean,
    items?: {
      title: string,
      url: string
    }[]
  }[]
}) => {
  const pathName = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Admin</SidebarGroupLabel>
      <SidebarMenu>
        {
          items.map((item) => {
            const hasSubItem = item.items && item.items.length > 0;
            const isActiveSubItem = hasSubItem ? item.items!.some((sub) => pathName === sub.url) : false;

            const isActiveItem = !hasSubItem && pathName === item.url;

            return hasSubItem ? (
              <Collapsible
               key={item.title}
               asChild
               defaultOpen={isActiveSubItem}
               className="group/collapsible"
              >
                <SidebarMenuItem
                  className={cn(isActiveSubItem ? 'bg-background' : '')}
                >
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton className={cn(isActiveSubItem ? 'bg-background' : '', 'hover:!bg-background')} tooltip={item.title}>
                      {item.icon && <item.icon />}
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"/>
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                   <SidebarMenuSub>
                    {
                      item.items!.map((subItem) => {
                        const isSubActive = pathName === subItem.url;
                        return (
                          <SidebarMenuSubItem
                           key={subItem.title}
                          >
                            <SidebarMenuSubButton
                             asChild
                             className={cn(isSubActive ? 'bg-background' : '', 'hover:bg-background')}
                            >
                              <a href={subItem.url}>
                                <span>{subItem.title}</span>
                              </a>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        )
                      })
                    }
                   </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ) : (
              <SidebarMenuItem key={item.title} className="mb-2">
                <SidebarMenuButton
                 tooltip={item.title}
                 asChild
                 className={cn(isActiveItem ? 'bg-background' : '', 'hover:bg-background')}
                >
                  <a href={item.url}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })
        }
      </SidebarMenu>
    </SidebarGroup>
  )
}