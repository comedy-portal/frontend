import type { Metadata } from 'next'

import { notFound } from 'next/navigation'

import { Subscriptions } from '@/components/features/me/subscriptions/subscriptions'
import { getUserData } from '@/services/user/user'
import { createMetadata } from '@/utils/helpers/metadata'
import { buildUserSubscriptionsUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

import UserSubscriptionsLoading from './loading'

type Params = Promise<{ username: string }>

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
    const params = await props.params

    return createMetadata({
        title: 'Подписки',
        description: 'Управляйте подписками на любимых комиков и группы на Камеди Портал.',
        path: buildUserSubscriptionsUrl(params.username),
        noindex: true,
    })
}

export default async function UserSubscriptionsPage(props: { params: Params }) {
    const params = await props.params

    return withAuth({
        onUnauth: 'notFound',
        skeleton: <UserSubscriptionsLoading />,
        getAuthData: getUserData,
        render: ({ data }) => {
            if (!data || data.username.toLowerCase() !== params.username.toLowerCase()) {
                notFound()
            }

            return <Subscriptions />
        },
    })
}
