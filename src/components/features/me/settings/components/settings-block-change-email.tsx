'use client'

import { ChangeEmail } from '@/components/features/auth/change-email'
import { useDialog } from '@/components/providers/dialog-provider'

import { SettingsBlock } from './settings-block'

export const SettingsBlockChangeEmail = () => {
    const dialog = useDialog()

    const handleOpenChangeEmailDialog = () => {
        dialog.open(<ChangeEmail />)
    }

    return (
        <SettingsBlock title="Электронная почта" actionLabel="Изменить" onAction={handleOpenChangeEmailDialog}>
            Ваш адрес электронной почты используется для входа в систему и получения уведомлений.
        </SettingsBlock>
    )
}
