import { useEffect, useEffectEvent } from 'react'

import { Keys } from '@/utils/enums/common'

export const useKeypress = (key: Keys, action: () => void) => {
    // Reads the latest `action` without re-subscribing on every render
    const onKeyup = useEffectEvent((event: KeyboardEvent) => {
        if (event.key === key) {
            action()
        }
    })

    useEffect(() => {
        const handleKeyup = (event: KeyboardEvent) => onKeyup(event)

        window.addEventListener('keyup', handleKeyup)
        return () => window.removeEventListener('keyup', handleKeyup)
    }, [])
}
