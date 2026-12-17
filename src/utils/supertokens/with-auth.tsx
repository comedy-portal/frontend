import { ReactNode } from 'react'

import { notFound } from 'next/navigation'

import { getSSRSessionHelper } from '@/utils/supertokens/supertokens.utils'
import { TryRefreshComponent } from '@/utils/supertokens/try-refresh-component'

type WithAuthOptions<T> = {
    getAuthData?: () => Promise<T>
    // 'notFound' hides pages that only make sense for a signed-in user
    onUnauth?: 'render' | 'notFound'
    render: (props: { isAuth: boolean; data: T | null }) => ReactNode
}

export const withAuth = async <T = unknown,>({ getAuthData, onUnauth = 'render', render }: WithAuthOptions<T>) => {
    const { accessTokenPayload, hasToken } = await getSSRSessionHelper()

    if (!accessTokenPayload) {
        // An expired token is refreshed on the client, which then reloads the page
        if (hasToken) {
            return <TryRefreshComponent key={Date.now()} />
        }

        if (onUnauth === 'notFound') {
            notFound()
        }

        return render({ isAuth: false, data: null })
    }

    const data = getAuthData ? await getAuthData() : null

    return render({ isAuth: true, data })
}
