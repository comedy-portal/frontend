import type { Metadata } from 'next'

import { LegalPrivacyPolicy } from '@/components/features/legal/legal-privacy-policy'
import { getSettings } from '@/services/settings/settings'
import { createMetadata } from '@/utils/helpers/metadata'

// prettier-ignore
export const metadata: Metadata = createMetadata({
    title: 'Политика конфиденциальности',
    description: 'Узнайте, как Камеди Портал собирает, использует и защищает ваши персональные данные при использовании сайта и его сервисов.',
    path: '/legal/privacy-policy',
})

export default async function LegalPrivacyPolicyPage() {
    const settings = await getSettings()

    return <LegalPrivacyPolicy supportEmail={settings.supportEmail} />
}
