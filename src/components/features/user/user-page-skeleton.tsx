'use client'

import { useParams, usePathname } from 'next/navigation'

import { Layout } from '@/components/features/layout/layout/layout'
import { SettingsSkeleton } from '@/components/features/me/settings/settings-skeleton'
import { SubscriptionsFeedSkeleton } from '@/components/features/me/subscriptions/components/subscriptions-feed-skeleton'
import { buildUserNav } from '@/utils/helpers/urls'

import { UserSidebarSkeleton } from './components/sidebar/user-sidebar-skeleton'
import { UserReviewsSkeleton } from './user-reviews/user-reviews-skeleton'
import { UserWatchlistsSkeleton } from './user-watchlists/user-watchlists-skeleton'

export const UserPageSkeleton = () => {
    const { username } = useParams<{ username: string }>()
    const pathname = usePathname()

    // Only the owner sees these tabs; on the public ones the skeleton shows the public tabs
    const isOwnerTab = pathname.endsWith('/subscriptions') || pathname.endsWith('/settings')

    return (
        <Layout
            title="Профиль"
            size="sm"
            nav={buildUserNav(username, isOwnerTab)}
            sidebar={{ component: <UserSidebarSkeleton />, showOnMobile: true }}
        >
            {getTabSkeleton(pathname)}
        </Layout>
    )
}

const getTabSkeleton = (pathname: string) => {
    if (pathname.endsWith('/watchlists')) {
        return <UserWatchlistsSkeleton />
    }

    if (pathname.endsWith('/subscriptions')) {
        return <SubscriptionsFeedSkeleton />
    }

    if (pathname.endsWith('/settings')) {
        return <SettingsSkeleton />
    }

    return <UserReviewsSkeleton />
}
