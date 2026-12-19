'use client'

import { useState } from 'react'

import { messages } from '@/messages'
import { useOnMountUnsafe } from '@/utils/hooks/use-on-mount-unsafe'
import { userAPI } from '@/utils/redux/services/user/user.api'
import { RestoreUserResponse } from '@/utils/redux/services/user/user.types'

import { TokenActionResult } from './token-action-result'

// prettier-ignore
const MESSAGES: Record<RestoreUserResponse['status'], string> = {
    OK: 'Ваш аккаунт успешно восстановлен. Вы можете войти, используя свои прежние учётные данные.',
    INVALID_TOKEN_ERROR: 'Похоже, что ссылка для восстановления аккаунта недействительна или истекла. Пожалуйста, попробуйте снова запросить восстановление аккаунта.',
}

type RestoreProps = {
    token: string
}

export const Restore = ({ token }: RestoreProps) => {
    const [status, setStatus] = useState<RestoreUserResponse['status']>()
    const [isFailed, setIsFailed] = useState(false)

    const [restoreUser, { isLoading }] = userAPI.useRestoreUserMutation()

    const isPending = !status && !isFailed

    useOnMountUnsafe(() => {
        const restoreAccount = async () => {
            try {
                const response = await restoreUser({ token }).unwrap()
                setStatus(response.status)
            } catch (error) {
                console.error('Failed to restore the account', error)
                setIsFailed(true)
            }
        }

        void restoreAccount()
    })

    return (
        <TokenActionResult
            pendingMessage="Пожалуйста, подождите, мы восстанавливаем Ваш аккаунт..."
            message={status ? MESSAGES[status] : messages.COMMON_ERROR_MESSAGE}
            isPending={isPending}
            isDisabled={isLoading}
        />
    )
}
