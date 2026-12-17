'use client'

import Session from 'supertokens-web-js/recipe/session'

import { useRouter } from 'next/navigation'

import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Confirmation } from '@/components/ui/confirmation'
import { messages } from '@/messages'
import { userAPI } from '@/utils/redux/services/user/user.api'

import { SettingsBlock } from './settings-block'

export const SettingsRevokeSessions = () => {
    const dialog = useDialog()
    const router = useRouter()
    const toast = useToast()

    const [revokeSessions] = userAPI.useRevokeSessionsMutation()

    const handleRevokeSessions = async () => {
        try {
            await revokeSessions().unwrap()
            await Session.signOut()
            router.push('/')
            router.refresh()
        } catch (error) {
            console.error('Failed to revoke the sessions', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        } finally {
            dialog.close()
        }
    }

    const handleOpenRevokeConfirmationDialog = () => {
        dialog.open(
            <Confirmation
                title="Выйти из всех сессий"
                message="Вы уверены, что хотите выйти из всех активных сессий? Это действие потребует повторной аутентификации на всех устройствах."
                intent="danger"
                onConfirm={handleRevokeSessions}
            />,
        )
    }

    return (
        <SettingsBlock
            title="Сессии"
            actionLabel="Выйти из всех сессий"
            isDanger
            onAction={handleOpenRevokeConfirmationDialog}
        >
            Вы можете выйти из всех активных сессий, чтобы защитить свою учётную запись. Это полезно, если Вы
            подозреваете, что кто-то получил доступ к Вашей учётной записи без Вашего разрешения.
        </SettingsBlock>
    )
}
