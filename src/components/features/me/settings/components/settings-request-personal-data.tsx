import { useDialog } from '@/components/providers/dialog-provider'
import { useToast } from '@/components/providers/toast-provider'
import { Confirmation } from '@/components/ui/confirmation'
import { ExternalLink } from '@/components/ui/external-link'
import { messages } from '@/messages'
import { userAPI } from '@/utils/redux/services/user/user.api'

import { SettingsBlock } from './settings-block'

export const SettingsRequestPersonalData = () => {
    const dialog = useDialog()
    const toast = useToast()

    const [requestPersonalData] = userAPI.useRequestPersonalDataMutation()

    const handleRequestPersonalData = async () => {
        try {
            await requestPersonalData().unwrap()
            toast.success('Запрос персональных данных', 'Запрос успешно отправлен. Проверьте электронную почту.')
        } catch (error) {
            console.error('Failed to request the personal data', error)
            toast.error(messages.COMMON_ERROR, messages.COMMON_ERROR_MESSAGE)
        } finally {
            dialog.close()
        }
    }

    const handleOpenPersonalDataConfirmationDialog = () => {
        dialog.open(
            <Confirmation
                title="Запрос персональных данных"
                message="Мы отправим копию Ваших персональных данных на адрес электронной почты, указанный в аккаунте. Продолжить?"
                onConfirm={handleRequestPersonalData}
            />,
        )
    }

    return (
        <SettingsBlock
            title="Персональные данные"
            actionLabel="Запросить"
            onAction={handleOpenPersonalDataConfirmationDialog}
        >
            Вы можете запросить копию персональных данных, которые мы храним. На почту придут файлы CSV с профилем,
            оценками и рецензиями, списком «Смотреть позже», подписками, жалобами и другими данными Вашего аккаунта.
            Подробнее в нашей{' '}
            <ExternalLink href="/legal/privacy-policy" className="link">
                Политике конфиденциальности
            </ExternalLink>
            .
        </SettingsBlock>
    )
}
