import { useSyncExternalStore } from 'react'

const subscribeToNothing = () => {
    return () => {}
}

// False on the server and during hydration, so the first client render matches the server HTML
export const useIsClient = (): boolean => {
    return useSyncExternalStore(
        subscribeToNothing,
        () => true,
        () => false,
    )
}
