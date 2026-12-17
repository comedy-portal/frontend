import { BellIcon } from 'lucide-react'

import Link from 'next/link'

import { useIsRehydrated } from '@/utils/hooks/use-is-rehydrated'
import { getLastEventId } from '@/utils/redux/features/user-slice'
import { useAppSelector } from '@/utils/redux/hooks'
import { notificationAPI } from '@/utils/redux/services/notification/notification.api'

type HeaderNotificationsBellProps = {
    onNavigate?: () => void
}

export const HeaderNotificationsBell = ({ onNavigate }: HeaderNotificationsBellProps) => {
    const isRehydrated = useIsRehydrated()
    const { data, isSuccess } = notificationAPI.useGetNotificationsQuery()

    const lastEventId = useAppSelector(getLastEventId)

    // The last seen notification comes from localStorage
    const hasNew =
        isRehydrated &&
        isSuccess &&
        data.length > 0 &&
        (lastEventId === null || Math.max(...data.map(item => item.id)) > lastEventId)

    return (
        <Link
            href="/me/subscriptions/notifications"
            aria-label={hasNew ? 'Уведомления, есть новые' : 'Уведомления'}
            className="relative cursor-pointer text-gray-300 hover:text-white"
            onClick={onNavigate}
        >
            <BellIcon />
            {hasNew ? (
                <div className="absolute top-0 right-0 box-content size-2 rounded-full border-2 border-gray-950 bg-red-500" />
            ) : null}
        </Link>
    )
}
