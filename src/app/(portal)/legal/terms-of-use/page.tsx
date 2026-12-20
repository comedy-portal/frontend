import type { Metadata } from 'next'

import { LegalTermsOfUse } from '@/components/features/legal/legal-terms-of-use'
import { getSettings } from '@/services/settings/settings'
import { createMetadata } from '@/utils/helpers/metadata'

// prettier-ignore
export const metadata: Metadata = createMetadata({
    title: 'Пользовательское соглашение',
    description: 'Ознакомьтесь с правилами использования Камеди Портал. Права и обязанности пользователей, условия публикации контента и использования сервиса.',
    path: '/legal/terms-of-use',
})

export default async function LegalTermsOfUsePage() {
    const settings = await getSettings()

    return <LegalTermsOfUse supportEmail={settings.supportEmail} />
}
