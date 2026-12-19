'use client'

import { useState } from 'react'

import Session from 'supertokens-web-js/recipe/session'

import { messages } from '@/messages'
import { useOnMountUnsafe } from '@/utils/hooks/use-on-mount-unsafe'
import { userAPI } from '@/utils/redux/services/user/user.api'
import { ConfirmUserDeletionResponse } from '@/utils/redux/services/user/user.types'

import { TokenActionResult } from './token-action-result'

// prettier-ignore
const MESSAGES: Record<ConfirmUserDeletionResponse['status'], string> = {
    OK: 'Мы начали процесс удаления Вашего аккаунта. Он может занять до нескольких дней. Пока удаление не завершено, Вы можете восстановить аккаунт по ссылке из письма, отправленного на Ваш адрес электронной почты.',
    INVALID_TOKEN_ERROR: 'Похоже, что ссылка для удаления аккаунта недействительна или истекла. Пожалуйста, попробуйте снова запросить удаление аккаунта.',
}

type ConfirmDeletionProps = {
    token: string
}

export const ConfirmDeletion = ({ token }: ConfirmDeletionProps) => {
    const [status, setStatus] = useState<ConfirmUserDeletionResponse['status']>()
    const [isFailed, setIsFailed] = useState(false)

    const [confirmUserDeletion, { isLoading }] = userAPI.useConfirmUserDeletionMutation()
    const [revokeSessions] = userAPI.useRevokeSessionsMutation()

    const isPending = !status && !isFailed

    useOnMountUnsafe(() => {
        const deleteAccount = async () => {
            try {
                const response = await confirmUserDeletion({ token }).unwrap()
                setStatus(response.status)
                // Signs out even if revoking the other sessions fails: the account is being deleted anyway
                await revokeSessions()
                await Session.signOut()
            } catch (error) {
                console.error('Failed to confirm the account deletion', error)
                setIsFailed(true)
            }
        }

        void deleteAccount()
    })

    return (
        <TokenActionResult
            pendingMessage="Пожалуйста, подождите, мы удаляем Ваш аккаунт..."
            message={status ? MESSAGES[status] : messages.COMMON_ERROR_MESSAGE}
            isPending={isPending}
            isDisabled={isLoading}
        />
    )
}
