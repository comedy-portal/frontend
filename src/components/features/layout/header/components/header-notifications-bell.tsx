import { BellIcon } from 'lucide-react'

import Link from 'next/link'

import { NOTIFICATIONS_URL } from '@/utils/helpers/urls'
import { notificationAPI } from '@/utils/redux/services/notification/notification.api'

type HeaderNotificationsBellProps = {
    onNavigate?: () => void
}

export const HeaderNotificationsBell = ({ onNavigate }: HeaderNotificationsBellProps) => {
    const { data } = notificationAPI.useGetUnreadNotificationsCountQuery(undefined, { refetchOnFocus: true })

    const hasNew = (data?.count ?? 0) > 0

    return (
        <Link
            href={NOTIFICATIONS_URL}
            aria-label={hasNew ? 'Уведомления, есть новые' : 'Уведомления'}
            className="touch-area relative flex items-center justify-center rounded-lg text-gray-300 transition-colors hover:text-white lg:size-9"
            onClick={onNavigate}
        >
            <div className="relative">
                <BellIcon className="size-6 lg:size-5.5" />
                {hasNew ? (
                    <div className="absolute top-0 right-0 box-content size-2 rounded-full border-2 border-gray-950 bg-red-500 lg:-top-0.75 lg:-right-px" />
                ) : null}
            </div>
        </Link>
    )
}
