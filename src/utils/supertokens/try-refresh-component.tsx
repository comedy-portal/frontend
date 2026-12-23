'use client'

import { ReactNode, useEffect, useState } from 'react'

import Session from 'supertokens-web-js/recipe/session'

import { useRouter } from 'next/navigation'

import { CommonError } from '@/components/ui/common-error'
import { isPersonalPage } from '@/utils/helpers/urls'

type TryRefreshComponentProps = {
    children?: ReactNode
}

let refreshPromise: Promise<void> | null = null

// Refreshes the session in the background. A public page stays as it is meanwhile, a personal one passes its skeleton
// as children.
export const TryRefreshComponent = ({ children }: TryRefreshComponentProps) => {
    const router = useRouter()

    const [hasError, setHasError] = useState(false)

    useEffect(() => {
        // The header, the page and the footer ask at the same time: one request and one update of the page serve them all
        refreshPromise ??= refreshSession(router).finally(() => {
            refreshPromise = null
        })

        refreshPromise.catch(error => {
            console.error('Failed to refresh the session', error)
            setHasError(true)
        })
    }, [router])

    if (hasError && children) {
        return <CommonError />
    }

    return children
}

const refreshSession = async (router: ReturnType<typeof useRouter>): Promise<void> => {
    const hasSession = await Session.attemptRefreshingSession()

    if (!hasSession) {
        await Session.signOut()

        // The address is checked here, not by the page: the header may finish the refresh before the page is hydrated
        if (isPersonalPage(window.location.pathname)) {
            router.push('/')
        }
    }

    router.refresh()
}
