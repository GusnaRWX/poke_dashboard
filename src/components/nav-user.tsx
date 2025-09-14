'use client'

import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  LogOut
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from "./ui/avatar"
import { Separator } from "./ui/separator"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu"

  import { SidebarMenu, SidebarMenuItem, SidebarMenuButton, useSidebar } from "./ui/sidebar"

  export const NavUser = ({
    user
  }: {
    user: {
      name: string
      email: string
      avatar: string
    }
  }) => {
    const {isMobile} = useSidebar()

    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            {/* trigger section of navigation user menu */}
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
               size={'lg'}
               className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={user.avatar} alt={user.email}/>
                  <AvatarFallback className="rounded-lg">DG</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{user.name}</span>
                  <span className="truncate text-xs">{user.email}</span>
                </div>
                <ChevronsUpDown className="ml-auto size-4"/>
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            {/* content section of navigation user menu */}
            <DropdownMenuContent
             className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg bg-card p-2"
             side={isMobile ? 'bottom' : 'right'}
             align="end"
             sideOffset={10}
            >
              {/* header section of content */}
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={user.avatar} alt={user.name}/>
                    <AvatarFallback className="rounded-lg">DG</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user.name}</span>
                    <span className="truncate text-xs">{user.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator>
                <Separator
                orientation='horizontal'
                className="mt-2 mb-1"
                />
              </DropdownMenuSeparator>
              <DropdownMenuGroup>
                {/* direction to Account page */}
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer hover:bg-background p-2 rounded-lg">
                  <BadgeCheck className="size-4"/>
                  <span className="text-sm">Account</span>
                </DropdownMenuItem>
                {/* direction to notification page */}
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer hover:bg-background p-2 rounded-lg">
                  <Bell className="size-4"/>
                  <span className="text-sm">Notifications</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator>
                <Separator
                orientation='horizontal'
                className="my-1"
                />
              </DropdownMenuSeparator>
              {/* section for logout trigger */}
              <DropdownMenuItem className="flex items-center gap-2 cursor-pointer hover:bg-background p-2 rounded-lg">
                <LogOut className="size-4"/>
                <span className="text-sm">Log Out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    )
  }