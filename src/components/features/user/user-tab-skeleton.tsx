'use client'

import { usePathname } from 'next/navigation'

import { SettingsSkeleton } from '@/components/features/me/settings/settings-skeleton'
import { SubscriptionsFeedSkeleton } from '@/components/features/me/subscriptions/components/subscriptions-feed-skeleton'

import { UserReviewsSkeleton } from './user-reviews/user-reviews-skeleton'
import { UserWatchlistsSkeleton } from './user-watchlists/user-watchlists-skeleton'

// The `loading.tsx` of the profile also covers its nested tabs, so the skeleton is chosen by the address
export const UserTabSkeleton = () => {
    const pathname = usePathname()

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
