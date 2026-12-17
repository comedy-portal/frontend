'use client'

import { useEffect, useState } from 'react'

import Session from 'supertokens-web-js/recipe/session'

import { useRouter } from 'next/navigation'

import { GlobalLoading } from '@/components/ui/global-loading'

export const TryRefreshComponent = () => {
    const router = useRouter()

    const [hasError, setHasError] = useState(false)

    useEffect(() => {
        const refreshSession = async () => {
            try {
                const hasSession = await Session.attemptRefreshingSession()

                if (hasSession) {
                    router.refresh()
                    return
                }

                await Session.signOut()
                router.push('/')
                router.refresh()
            } catch (error) {
                console.error('Failed to refresh the session', error)
                setHasError(true)
            }
        }

        void refreshSession()
    }, [router])

    if (hasError) {
        return <div>Что-то пошло не так, перезагрузите страницу</div>
    }

    return <GlobalLoading />
}
