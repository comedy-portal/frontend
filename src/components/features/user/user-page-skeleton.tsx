'use client'

import { useParams, usePathname } from 'next/navigation'

import { Layout } from '@/components/features/layout/layout/layout'
import { buildUserNav, isPersonalPage } from '@/utils/helpers/urls'

import { UserSidebarSkeleton } from './components/sidebar/user-sidebar-skeleton'
import { UserTabSkeleton } from './user-tab-skeleton'

export const UserPageSkeleton = () => {
    const { username } = useParams<{ username: string }>()
    const pathname = usePathname()

    // Only the owner sees these tabs; on the public ones the skeleton shows the public tabs
    return (
        <Layout
            title="Профиль"
            size="sm"
            nav={buildUserNav(username, isPersonalPage(pathname))}
            sidebar={{ component: <UserSidebarSkeleton />, shouldShowOnMobile: true }}
        >
            <UserTabSkeleton />
        </Layout>
    )
}
