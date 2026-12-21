import { BellIcon } from 'lucide-react'

import Link from 'next/link'

import { NOTIFICATIONS_URL } from '@/utils/helpers/urls'
import { useIsRehydrated } from '@/utils/hooks/use-is-rehydrated'
import { getLastEventId } from '@/utils/redux/features/user-slice'
import { useAppSelector } from '@/utils/redux/hooks'
import { notificationAPI } from '@/utils/redux/services/notification/notification.api'

export const HeaderNotificationsBell = () => {
    const isRehydrated = useIsRehydrated()
    const { data, isSuccess } = notificationAPI.useGetNotificationsQuery()

    const lastEventId = useAppSelector(getLastEventId)

    const hasNew =
        isRehydrated &&
        isSuccess &&
        data.length > 0 &&
        (lastEventId === null || Math.max(...data.map(item => item.id)) > lastEventId)

    return (
        <Link
            href={NOTIFICATIONS_URL}
            aria-label={hasNew ? 'Уведомления, есть новые' : 'Уведомления'}
            className="relative flex size-8 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-gray-800 hover:text-white min-[360px]:size-9"
        >
            <BellIcon size={22} />
            {hasNew ? (
                <div className="absolute top-1 right-1.5 box-content size-2 rounded-full border-2 border-gray-950 bg-red-500" />
            ) : null}
        </Link>
    )
}
