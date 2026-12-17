import type { Metadata } from 'next'

import { VerifyEmail } from '@/components/features/auth/verify-email'

export const metadata: Metadata = {
    title: 'Подтверждение электронной почты',
}

export default async function VerifyEmailPage() {
    return <VerifyEmail />
}
