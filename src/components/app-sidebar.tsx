'use client'
import * as React from 'react'

import {
  Package,
  ShoppingBasket,
  User,
  Home,
  Settings
} from "lucide-react"

import { NavMain } from "./nav-main"
import { NavUser } from "./nav-user"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from "./ui/sidebar"

import Image from "next/image"
import {USERS, LOGO} from '@/lib/constants';

const staticData = {
  user: {
    name: 'Gusna',
    email: 'dg@gmail.com',
    avatar: USERS
  },
  navMain: [
    {
      title: 'Home',
      url: '/',
      icon: Home
    },
    {
      title: 'Products',
      url: '/admin/products',
      icon: Package
    },
    {
      title: 'Cart',
      url: '/admin/cart',
      icon: ShoppingBasket
    },
    {
      title: 'Users',
      url: '/admin/users',
      icon: User
    },
    {
      title: 'Settings',
      url: '/admin/settings',
      icon: Settings,
      items: [
        {
          title: 'Banners',
          url: '/admin/settings/banners'
        },
        {
          title: 'Promo',
          url: '/admin/settings/promo'
        },
      ]
    }
  ]
}

export const AppSidebar = ({...props}: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar {...props} collapsible='icon'>
      {/* sidebar header section */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size={'lg'}>
              <a href="#" className='item-center flex gap-3'>
                <div className='flex items-center aspect-square size-8 justify-center rounded-lg bg-transparent'>
                  <Image
                   src={LOGO}
                   alt='logo'
                   width={32}
                   height={32}
                   className='rounded object-contain'
                  />
                </div>
                <div className='flex flex-col gap-0.5 leading-none'>
                  <span className='font-medium'>Fake Store</span>
                  <span className='text-muted-foreground text-xs'>v1.0.0</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      {/* sidebar content section*/}
      <SidebarContent>
        <NavMain items={staticData.navMain}/>
      </SidebarContent>
      {/* sidebar footer section*/}
      <SidebarFooter>
        <NavUser
         user={{
          name: 'Gusna',
          email: 'dg@gmail.com',
          avatar: USERS
         }}
        />
      </SidebarFooter>
      {/* sidebar rail */}
      <SidebarRail />
    </Sidebar>
  )
}