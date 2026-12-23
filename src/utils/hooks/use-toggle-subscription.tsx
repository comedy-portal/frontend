import { useState } from 'react'

import { useRouter } from 'next/navigation'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { messages } from '@/messages'
import { SubscriptionType } from '@/utils/enums/common'
import { subscriptionsAPI } from '@/utils/redux/services/subscriptions/subscriptions.api'

type UseToggleSubscriptionOptions = {
    id: number
    type: SubscriptionType
    isAuth: boolean
    isSubscribed: boolean
}

export const useToggleSubscription = ({ id, type, isAuth, isSubscribed }: UseToggleSubscriptionOptions) => {
    const dialog = useDialog()
    const router = useRouter()
    const toast = useToast()

    const [isToggling, setIsToggling] = useState(false)

    const [subscribe] = subscriptionsAPI.useSubscribeMutation()
    const [unsubscribe] = subscriptionsAPI.useUnsubscribeMutation()

    const toggleSubscription = async () => {
        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        if (isToggling) {
            return
        }

        setIsToggling(true)

        try {
            if (isSubscribed) {
                await unsubscribe({ id, type }).unwrap()
            } else {
                await subscribe({ id, type }).unwrap()
            }

            router.refresh()
        } catch (error) {
            console.error('Failed to toggle the subscription', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        } finally {
            setIsToggling(false)
        }
    }

    return { toggleSubscription, isToggling }
}
