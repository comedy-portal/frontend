import { ReactNode } from 'react'

import { notFound } from 'next/navigation'

import { getSSRSessionHelper } from '@/utils/supertokens/supertokens.utils'
import { TryRefreshComponent } from '@/utils/supertokens/try-refresh-component'

type RenderProps<T> = {
    data: T | null
    userId: number | null
    isAuth: boolean
    isRefreshing: boolean
}

type WithAuthOptions<T> = {
    getAuthData?: () => Promise<T>
    render: (props: RenderProps<T>) => ReactNode
} & (
    | { onUnauth?: 'render'; skeleton?: undefined }
    // A personal page shows its skeleton until the session is confirmed
    | { onUnauth: 'notFound'; skeleton: ReactNode }
)

export const withAuth = async <T = unknown,>({
    getAuthData,
    onUnauth = 'render',
    skeleton,
    render,
}: WithAuthOptions<T>) => {
    const { hasToken, isVerified, userId } = await getSSRSessionHelper()

    // The refresh token is sent only to the API, so an expired session is refreshed in the browser
    const isRefreshing = hasToken && !isVerified

    if (onUnauth === 'notFound') {
        if (!hasToken) {
            notFound()
        }

        if (isRefreshing) {
            return <TryRefreshComponent>{skeleton}</TryRefreshComponent>
        }
    }

    const data = isVerified && getAuthData ? await getAuthData() : null

    // The markup is the same before and after the refresh, so the page keeps its state and a playing video
    return (
        <>
            {render({ data, userId, isAuth: hasToken, isRefreshing })}
            {isRefreshing ? <TryRefreshComponent /> : null}
        </>
    )
}
