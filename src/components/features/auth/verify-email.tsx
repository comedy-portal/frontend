'use client'

import { useState } from 'react'

import { verifyEmail } from 'supertokens-web-js/recipe/emailverification'

import { useOnMountUnsafe } from '@/utils/hooks/use-on-mount-unsafe'

import { TokenActionResult } from './token-action-result'

type VerifyEmailStatus = Awaited<ReturnType<typeof verifyEmail>>['status']

// prettier-ignore
const MESSAGES: Partial<Record<VerifyEmailStatus, string>> = {
    OK: 'Подтверждение электронной почты успешно завершено.',
    EMAIL_VERIFICATION_INVALID_TOKEN_ERROR: 'Похоже, что ссылка для подтверждения электронной почты недействительна или истекла. В этом случае Вам нужно повторить запрос на изменение электронной почты.',
}

export const VerifyEmail = () => {
    const [status, setStatus] = useState<VerifyEmailStatus>()

    useOnMountUnsafe(() => {
        const confirmEmail = async () => {
            try {
                const response = await verifyEmail()
                setStatus(response.status)
            } catch (error) {
                console.error('Failed to verify the email', error)
            }
        }

        void confirmEmail()
    })

    return (
        <TokenActionResult
            pendingMessage="Проверка электронной почты..."
            message={status ? MESSAGES[status] : null}
            isPending={!status}
        />
    )
}
