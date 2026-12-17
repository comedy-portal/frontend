'use client'

import { useState } from 'react'

import { BellOffIcon, BellPlusIcon } from 'lucide-react'

import { useRouter } from 'next/navigation'

import { SignUp } from '@/components/features/auth/sign-up'
import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Button } from '@/components/ui/forms/button'
import { messages } from '@/messages'
import { subscriptionsAPI } from '@/utils/redux/services/subscriptions/subscriptions.api'
import { SubscriptionType } from '@/utils/redux/services/subscriptions/subscriptions.types'

type SubscribeButtonProps = {
    id: number
    type: SubscriptionType
    isActive: boolean
    isAuth: boolean
}

export const SubscribeButton = ({ id, type, isActive, isAuth }: SubscribeButtonProps) => {
    const dialog = useDialog()
    const router = useRouter()
    const toast = useToast()

    const [isToggling, setIsToggling] = useState(false)

    const [subscribe] = subscriptionsAPI.useSubscribeMutation()
    const [unsubscribe] = subscriptionsAPI.useUnsubscribeMutation()

    const handleToggleSubscription = async () => {
        if (!isAuth) {
            dialog.open(<SignUp />)
            return
        }

        setIsToggling(true)

        try {
            if (isActive) {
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

    return (
        <Button
            size="lg"
            variant="primary"
            disabled={isToggling}
            className="flex w-full items-center justify-center gap-x-2"
            onClick={handleToggleSubscription}
        >
            {isActive ? (
                <>
                    <BellOffIcon />
                    Убрать из подписок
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
