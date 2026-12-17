import { useEffect, useEffectEvent } from 'react'

export const useTimeout = (callback: () => void, delay: number | null) => {
    const onTimeout = useEffectEvent(callback)

    useEffect(() => {
        if (delay === null) {
            return
        }

        const timeoutId = setTimeout(() => onTimeout(), delay)
        return () => clearTimeout(timeoutId)
    }, [delay])
}
