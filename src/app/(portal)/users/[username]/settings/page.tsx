import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { Settings } from '@/components/features/me/settings/settings'
import { getUserData } from '@/services/user/user'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildUserSettingsUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

import UserSettingsLoading from './loading'

type Params = Promise<{ username: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params

    return createMetadata({
        title: 'Настройки',
        description: 'Настройки вашего профиля и персональных данных на Камеди Портал.',
        path: buildUserSettingsUrl(params.username),
        noindex: true,
    })
}

export default async function UserSettingsPage(props: { params: Params }) {
    const params = await props.params

    return withAuth({
        onUnauth: 'notFound',
        skeleton: <UserSettingsLoading />,
        getAuthData: getUserData,
        render: ({ data }) => {
            if (!data || data.username.toLowerCase() !== params.username.toLowerCase()) {
                notFound()
            }

            return <Settings user={data} />
        },
    })
}
