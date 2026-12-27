'use client'

import Link from 'next/link'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { subscriptionsAPI } from '@/redux/services/subscriptions/subscriptions.api'

import { SubscriptionsFeedItem } from './subscriptions-feed-item'
import { SubscriptionsFeedSkeleton } from './subscriptions-feed-skeleton'

export const SubscriptionsFeed = () => {
    const { data, isSuccess, isError } = subscriptionsAPI.useGetSubscriptionsQuery()

    if (isError) {
        return <CommonError />
    }

    if (isSuccess && data.length === 0) {
        return (
            <EmptyMessage>
                У&nbsp;Вас пока нет подписок.
                <br />
                Нажмите на&nbsp;колокольчик на&nbsp;карточке{' '}
                <Link href="/comedians" className="link">
                    комика
                </Link>{' '}
                или{' '}
                <Link href="/comedians/groups" className="link">
                    группы
                </Link>
                , и&nbsp;мы&nbsp;сообщим о&nbsp;новых выступлениях.
            </EmptyMessage>
        )
    }

    if (!isSuccess) {
        return <SubscriptionsFeedSkeleton />
    }

    return (
        <div className="space-y-3">
            {data.map(subscription => (
                <SubscriptionsFeedItem
                    key={`subscription-feed-item-${subscription.type}-${subscription.entity.id}`}
                    subscription={subscription}
                />
            ))}
        </div>
    )
}
