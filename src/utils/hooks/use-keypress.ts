import { useEffect, useEffectEvent } from 'react'

import { Keys } from '@/utils/enums/common'

export const useKeypress = (key: Keys, action: () => void) => {
    const onKeyup = useEffectEvent((event: KeyboardEvent) => {
        if (event.key === key) {
            action()
        }
    })

    useEffect(() => {
        const handleRunAction = (event: KeyboardEvent) => onKeyup(event)

        window.addEventListener('keyup', handleRunAction)
        return () => window.removeEventListener('keyup', handleRunAction)
    }, [])
}
