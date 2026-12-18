'use client'

import { useEffect } from 'react'

import Link from 'next/link'

import { CommonError } from '@/components/ui/common-error'
import { EmptyMessage } from '@/components/ui/empty-message'
import { setLastEventId } from '@/utils/redux/features/user-slice'
import { useAppDispatch } from '@/utils/redux/hooks'
import { notificationAPI } from '@/utils/redux/services/notification/notification.api'

import { NotificationsFeedItem } from './notifications-feed-item'
import { NotificationsFeedSkeleton } from './notifications-feed-skeleton'

export const NotificationsFeed = () => {
    const { data, isSuccess, isError } = notificationAPI.useGetNotificationsQuery()
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (isSuccess && data.length > 0) {
            dispatch(setLastEventId(Math.max(...data.map(notification => notification.id))))
        }
    }, [isSuccess, data, dispatch])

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
                        createdAt={new Date(notification.createdAt)}
                    />
                ) : null,
            )}
        </div>
    )
}
