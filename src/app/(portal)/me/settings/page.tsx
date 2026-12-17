import { notFound } from 'next/navigation'

import { Settings } from '@/components/features/me/settings/settings'
import { getUserData } from '@/services/user/user'
import { withAuth } from '@/utils/supertokens/with-auth'

export default function SettingsPage() {
    return withAuth({
        onUnauth: 'notFound',
        getAuthData: getUserData,
        render: ({ data }) => {
            if (!data) {
                notFound()
            }

            return <Settings username={data.username.toLowerCase()} />
        },
    })
}
