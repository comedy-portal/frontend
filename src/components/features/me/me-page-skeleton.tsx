'use client'

import { usePathname } from 'next/navigation'

import { Layout } from '@/components/features/layout/layout/layout'
import { NotificationsFeedSkeleton } from '@/components/features/me/notifications/components/notifications-feed-skeleton'
import { SettingsSkeleton } from '@/components/features/me/settings/settings-skeleton'
import { SubscriptionsFeedSkeleton } from '@/components/features/me/subscriptions/components/subscriptions-feed-skeleton'
import { UserSidebarSkeleton } from '@/components/features/user/components/sidebar/user-sidebar-skeleton'
import { SUBSCRIPTIONS_NAV } from '@/utils/dict/subscriptions-nav'

// The personal pages wait for the profile in their layouts: one loading page for all of them, chosen by the address
export const MePageSkeleton = () => {
    const pathname = usePathname()

    const sidebar = { component: <UserSidebarSkeleton />, showOnMobile: false }

    if (pathname === '/me') {
        return null
    }

    if (pathname.startsWith('/me/settings')) {
        return (
            <Layout title="Настройки" size="sm" sidebar={sidebar}>
                <SettingsSkeleton />
            </Layout>
        )
    }

    return (
        <Layout title="Подписки" size="sm" nav={SUBSCRIPTIONS_NAV} sidebar={sidebar}>
            {pathname.endsWith('/notifications') ? <NotificationsFeedSkeleton /> : <SubscriptionsFeedSkeleton />}
        </Layout>
    )
}
