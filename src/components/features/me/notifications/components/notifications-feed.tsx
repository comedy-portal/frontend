'use client'

import { useEffect } from 'react'

import Link from 'next/link'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { LoadMore } from '@/components/ui/load-more'
import { getLoadedItems } from '@/utils/redux/services/cache'
import { notificationAPI } from '@/utils/redux/services/notification/notification.api'

import { NotificationsFeedItem } from './notifications-feed-item'
import { NotificationsFeedSkeleton } from './notifications-feed-skeleton'

export const NotificationsFeed = () => {
    const { data, hasNextPage, isFetching, isFetchingNextPage, isError, fetchNextPage } =
        notificationAPI.useGetNotificationsInfiniteQuery(undefined, {
            refetchOnMountOrArgChange: true,
            refetchOnFocus: true,
        })
    const [markAsSeen] = notificationAPI.useMarkNotificationsAsSeenMutation()

    const notifications = getLoadedItems(data)
    const hasFreshList = Boolean(notifications) && (!isFetching || isFetchingNextPage)

    // Opening the page marks everything as seen and updates the bell, also when another device has already seen it all.
    // The list from the cache may be old, so it waits for a fresh one
    useEffect(() => {
        if (hasFreshList) {
            void markAsSeen()
                .unwrap()
                .catch(error => {
                    console.error('Failed to mark the notifications as seen', error)
                })
        }
    }, [hasFreshList, markAsSeen])

    const handleLoadMore = () => {
        void fetchNextPage()
    }

    if (isError && !notifications) {
        return <CommonError />
    }

    if (!notifications) {
        return <NotificationsFeedSkeleton />
    }

    if (notifications.length === 0) {
        return (
            <EmptyMessage>
                У Вас пока нет уведомлений.
                <br />
                Здесь появятся новые выступления{' '}
                <Link href="/comedians" className="link">
                    комиков
                </Link>{' '}
                и{' '}
                <Link href="/comedians/groups" className="link">
                    групп
                </Link>
                , на&nbsp;которых Вы подпишетесь на&nbsp;странице их&nbsp;профиля.
            </EmptyMessage>
        )
    }

    return (
        <div className="flex flex-col gap-y-12">
            <div className="space-y-3">
                {/* A kind of notification that this version of the site does not know yet is skipped */}
                {notifications.map(notification =>
                    notification.type === 'CONTENT_PUBLISHED' && notification.content ? (
                        <NotificationsFeedItem
                            key={`notifications-feed-item-${notification.id}`}
                            content={notification.content}
                            createdAt={notification.createdAt}
                            isNew={notification.isNew}
                        />
                    ) : null,
                )}
            </div>

            {hasNextPage ? <LoadMore isLoading={isFetchingNextPage} onClick={handleLoadMore} /> : null}
        </div>
    )
}
