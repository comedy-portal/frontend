import type { Metadata } from 'next'

import { Restore } from '@/components/features/auth/restore'

export const metadata: Metadata = {
    title: 'Восстановление аккаунта',
}

type SearchParams = Promise<{ token?: string }>

export default async function RestorePage(props: { searchParams: SearchParams }) {
    const searchParams = await props.searchParams
    return <Restore token={searchParams.token ?? ''} />
}
