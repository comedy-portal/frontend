'use client'

import { useEffect, useState } from 'react'

import Link from 'next/link'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { useIsRehydrated } from '@/utils/hooks/use-is-rehydrated'
import { getLastEventId, setLastEventId } from '@/utils/redux/features/user-slice'
import { useAppDispatch, useAppSelector } from '@/utils/redux/hooks'
import { notificationAPI } from '@/utils/redux/services/notification/notification.api'

import { NotificationsFeedItem } from './notifications-feed-item'
import { NotificationsFeedSkeleton } from './notifications-feed-skeleton'

export const NotificationsFeed = () => {
    const isRehydrated = useIsRehydrated()

    // The last notification seen before this visit: opening the page marks everything as seen, the new ones stay marked
    const [previousLastEventId, setPreviousLastEventId] = useState<number | null>()

    const lastEventId = useAppSelector(getLastEventId)
    const { data, isSuccess, isError } = notificationAPI.useGetNotificationsQuery()
    const dispatch = useAppDispatch()

    // Nothing is marked until the saved state is loaded
    const newAfterId = previousLastEventId === undefined ? Infinity : (previousLastEventId ?? 0)

    if (isRehydrated && previousLastEventId === undefined) {
        setPreviousLastEventId(lastEventId)
    }

    useEffect(() => {
        if (isRehydrated && isSuccess && data.length > 0) {
            dispatch(setLastEventId(Math.max(...data.map(notification => notification.id))))
        }
    }, [isRehydrated, isSuccess, data, dispatch])

    if (isError) {
        return <CommonError />
    }

    if (!isSuccess) {
        return <NotificationsFeedSkeleton />
    }

    if (data.length === 0) {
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
        <div className="space-y-3">
            {data.map(notification =>
                notification.content ? (
                    <NotificationsFeedItem
                        key={`notifications-feed-item-${notification.id}`}
                        entity={notification.entity}
                        content={notification.content}
                        createdAt={notification.createdAt}
                        isNew={notification.id > newAfterId}
                    />
                ) : null,
            )}
        </div>
    )
}
