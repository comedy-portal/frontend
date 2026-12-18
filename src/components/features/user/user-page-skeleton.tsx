'use client'

import { useParams, usePathname } from 'next/navigation'

import { Layout } from '@/components/features/layout/layout/layout'
import { buildUserNav } from '@/utils/helpers/urls'

import { UserSidebarSkeleton } from './components/sidebar/user-sidebar-skeleton'
import { UserReviewsSkeleton } from './user-reviews/user-reviews-skeleton'
import { UserWatchlistsSkeleton } from './user-watchlists/user-watchlists-skeleton'

export const UserPageSkeleton = () => {
    const { username } = useParams<{ username: string }>()
    const pathname = usePathname()

    return (
        <Layout
            title="Профиль"
            size="sm"
            nav={buildUserNav(username)}
            sidebar={{ component: <UserSidebarSkeleton />, showOnMobile: true }}
        >
            {pathname.endsWith('/watchlists') ? <UserWatchlistsSkeleton /> : <UserReviewsSkeleton />}
        </Layout>
    )
}
