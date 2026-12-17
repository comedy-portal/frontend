import type { Metadata } from 'next'

import { ConfirmDeletion } from '@/components/features/auth/confirm-deletion'

export const metadata: Metadata = {
    title: 'Удаление аккаунта',
}

type SearchParams = Promise<{ token?: string }>

export default async function ConfirmDeletionPage(props: { searchParams: SearchParams }) {
    const searchParams = await props.searchParams
    return <ConfirmDeletion token={searchParams.token ?? ''} />
}
