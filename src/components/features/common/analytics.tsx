'use client'

import { GoogleAnalytics } from '@next/third-parties/google'

import { GA_MEASUREMENT_ID } from '@/utils/constants'
import { useIsRehydrated } from '@/utils/hooks/use-is-rehydrated'
import { getIsCookieAccepted } from '@/utils/redux/features/user-slice'
import { useAppSelector } from '@/utils/redux/hooks'

import { YandexMetrika } from './yandex-metrika'

// Analytics starts only after the visitor accepts cookies in the banner
export const Analytics = () => {
    const isRehydrated = useIsRehydrated()

    const isCookieAccepted = useAppSelector(getIsCookieAccepted)

    if (!isRehydrated || !isCookieAccepted) {
        return null
    }

    return (
        <>
            {GA_MEASUREMENT_ID ? <GoogleAnalytics gaId={GA_MEASUREMENT_ID} /> : null}
            <YandexMetrika />
        </>
    )
}
