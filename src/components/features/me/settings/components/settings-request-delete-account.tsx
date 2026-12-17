'use client'

import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Confirmation } from '@/components/ui/confirmation'
import { messages } from '@/messages'
import { userAPI } from '@/utils/redux/services/user/user.api'

import { SettingsBlock } from './settings-block'

export const SettingsRequestDeleteAccount = () => {
    const dialog = useDialog()
    const toast = useToast()

    const [requestUserDeletion] = userAPI.useRequestUserDeletionMutation()

    const handleRequestAccountDeletion = async () => {
        try {
            await requestUserDeletion().unwrap()
            toast.success(
                'Удаление аккаунта',
                'Запрос на удаление аккаунта успешно отправлен. Проверьте электронную почту и следуйте инструкциям.',
            )
        } catch (error) {
            console.error('Failed to request the account deletion', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        } finally {
            dialog.close()
        }
    }

    const handleOpenDeleteConfirmationDialog = () => {
        dialog.open(
            <Confirmation
                title="Удаление аккаунта"
                message="Вы уверены, что хотите удалить свой аккаунт?"
                intent="danger"
                onConfirm={handleRequestAccountDeletion}
            />,
        )
    }

    return (
        <SettingsBlock
            title="Аккаунт"
            actionLabel="Удалить аккаунт"
            isDanger
            onAction={handleOpenDeleteConfirmationDialog}
        >
            Вы можете запросить удаление своей учётной записи и всех связанных с ней данных. Вы сможете восстановить её,
            перейдя по ссылке, отправленной на Ваш адрес электронной почты до завершения процесса удаления.
        </SettingsBlock>
    )
}
