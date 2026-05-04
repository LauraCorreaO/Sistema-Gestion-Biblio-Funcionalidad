'use client';

import * as React from 'react';

import { NavDocuments } from '@/components/nav-documents';
import { NavSecondary } from '@/components/nav-secondary';
import { NavUser } from '@/components/nav-user';
import Image from 'next/image';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Menu01Icon,
  ChartHistogramIcon,
  UserGroupIcon,
  CommandIcon,
  BookOpen01Icon,
} from '@hugeicons/core-free-icons';
import type { SessionUser } from '@/lib/auth';

function getNavigation(user: SessionUser) {
  return [
    {
      title: 'Transacciones',
      url: '/transactions',
      icon: <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />,
    },
    {
      title: 'Maestros / Libros',
      url: '/books',
      icon: <HugeiconsIcon icon={ChartHistogramIcon} strokeWidth={2} />,
    },
    ...(user.role === 'ADMIN'
      ? [
          {
            title: 'Usuarios',
            url: '/users',
            icon: <HugeiconsIcon icon={UserGroupIcon} strokeWidth={2} />,
          },
        ]
      : []),
  ];
}

const documents = [
    {
      name: 'Panel general',
      url: '/dashboard',
      icon: <HugeiconsIcon icon={CommandIcon} strokeWidth={2} />,
    },
    {
      name: 'Catalogo',
      url: '/books',
      icon: <HugeiconsIcon icon={BookOpen01Icon} strokeWidth={2} />,
    },
];

export function AppSidebar({
  user,
  ...props
}: React.ComponentProps<typeof Sidebar> & { user: SessionUser }) {
  return (
    <Sidebar collapsible='offcanvas' {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className='data-[slot=sidebar-menu-button]:p-1.5!'>
              <a href='#'>
                <Image src='/LogoGreen.png' alt='Biblioteca' width={56} height={56} className='' />
                <span className='font-semibold'>Biblioteca</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavSecondary items={getNavigation(user)} />
        <NavDocuments items={documents} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser
          user={{
            name: user.name,
            email: user.email,
            avatar: user.image ?? '',
            role: user.role,
          }}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
