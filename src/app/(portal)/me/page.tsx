import { notFound, redirect } from 'next/navigation'

import { getUserData } from '@/services/user/user'
import { buildUserUrl } from '@/utils/helpers/urls'
import { withAuth } from '@/utils/supertokens/with-auth'

export default function MePage() {
    return withAuth({
        onUnauth: 'notFound',
        getAuthData: getUserData,
        render: ({ data }) => {
            if (!data) {
                notFound()
            }

            redirect(buildUserUrl(data.username.toLowerCase()))
        },
    })
}
