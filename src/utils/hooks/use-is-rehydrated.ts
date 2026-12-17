import { useSyncExternalStore } from 'react'

import { useAppSelector } from '@/utils/redux/hooks'

const subscribeToNothing = () => {
    return () => {}
}

// The server and the hydration render see `false`, the browser `true`
const useIsClient = () => {
    return useSyncExternalStore(
        subscribeToNothing,
        () => true,
        () => false,
    )
}

// Whether the persisted Redux state (banners closed, cookies accepted, last seen notification) has been restored
// from localStorage. Components that depend on it render nothing until then, so returning visitors see no flicker
export const useIsRehydrated = (): boolean => {
    const isClient = useIsClient()
    const isRehydrated = useAppSelector(state => state._persist.rehydrated)

    return isClient && isRehydrated
}
