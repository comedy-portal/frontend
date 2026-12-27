import { BellOffIcon, BellPlusIcon } from 'lucide-react'

import { Button } from '@/components/ui/forms/button'
import { SubscriptionType } from '@/utils/enums/common'
import { useToggleSubscription } from '@/utils/hooks/use-toggle-subscription'

type SubscribeButtonProps = {
    id: number
    type: SubscriptionType
    isActive: boolean
    isAuth: boolean
}

export const SubscribeButton = ({ id, type, isActive, isAuth }: SubscribeButtonProps) => {
    const { toggleSubscription, isToggling } = useToggleSubscription({ id, type, isAuth, isSubscribed: isActive })

    return (
        <Button
            size="lg"
            variant="primary"
            disabled={isToggling}
            className="flex w-full items-center justify-center gap-x-2"
            onClick={toggleSubscription}
        >
            {isActive ? (
                <>
                    <BellOffIcon />
                    Убрать из&nbsp;подписок
                </>
            ) : (
                <>
                    <BellPlusIcon />
                    Подписаться
                </>
            )}
        </Button>
    )
}
