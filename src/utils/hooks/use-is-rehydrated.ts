import { useSyncExternalStore } from 'react'

import { useAppSelector } from '@/utils/redux/hooks'

const subscribeToNothing = () => {
    return () => {}
}

const useIsClient = () => {
    return useSyncExternalStore(
        subscribeToNothing,
        () => true,
        () => false,
    )
}

export const useIsRehydrated = (): boolean => {
    const isClient = useIsClient()
    const isRehydrated = useAppSelector(state => state._persist.rehydrated)

    return isClient && isRehydrated
}
