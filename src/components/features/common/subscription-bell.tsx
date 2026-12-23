import classNames from 'classnames'
import { BellIcon } from 'lucide-react'

import { SubscriptionType } from '@/utils/enums/common'
import { useToggleSubscription } from '@/utils/hooks/use-toggle-subscription'

type SubscriptionBellProps = {
    id: number
    type: SubscriptionType
    isAuth: boolean
    isSubscribed: boolean
}

// The small control in the corner of a comedian's or a group's card
export const SubscriptionBell = ({ id, type, isAuth, isSubscribed }: SubscriptionBellProps) => {
    const { toggleSubscription, isToggling } = useToggleSubscription({ id, type, isAuth, isSubscribed })

    return (
        <button
            type="button"
            aria-label={isSubscribed ? 'Убрать из подписок' : 'Подписаться'}
            aria-pressed={isSubscribed}
            disabled={isToggling}
            className={classNames(
                'touch-area relative shrink-0 cursor-pointer hover:text-gray-950',
                isSubscribed ? 'text-gray-700' : 'text-gray-400',
            )}
            onClick={toggleSubscription}
        >
            <BellIcon size={20} fill={isSubscribed ? 'currentColor' : 'none'} />
        </button>
    )
}
