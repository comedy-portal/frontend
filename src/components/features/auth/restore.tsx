'use client'

import { useState } from 'react'

import { useOnMountUnsafe } from '@/utils/hooks/use-on-mount-unsafe'
import { userAPI } from '@/utils/redux/services/user/user.api'
import { RestoreUserResponse } from '@/utils/redux/services/user/user.types'

import { TokenActionResult } from './token-action-result'

// prettier-ignore
const MESSAGES: Record<RestoreUserResponse['status'], string> = {
    OK: 'Ваш аккаунт успешно восстановлен. Вы можете войти, используя свои прежние учетные данные.',
    INVALID_TOKEN_ERROR: 'Похоже, что ссылка для восстановления аккаунта недействительна или истекла. Пожалуйста, попробуйте снова запросить восстановление аккаунта.',
}

type RestoreProps = {
    token: string
}

export const Restore = ({ token }: RestoreProps) => {
    const [status, setStatus] = useState<RestoreUserResponse['status']>()

    const [restoreUser, { isLoading }] = userAPI.useRestoreUserMutation()

    useOnMountUnsafe(() => {
        const restoreAccount = async () => {
            try {
                const response = await restoreUser({ token }).unwrap()
                setStatus(response.status)
            } catch (error) {
                console.error('Failed to restore the account', error)
            }
        }

        void restoreAccount()
    })

    return (
        <TokenActionResult
            pendingMessage="Пожалуйста подождите, мы восстанавливаем Ваш аккаунт..."
            message={status ? MESSAGES[status] : null}
            isPending={!status}
            isDisabled={isLoading}
        />
    )
}
