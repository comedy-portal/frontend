import { EffectCallback, useEffect, useRef } from 'react'

export const useOnMountUnsafe = (effect: EffectCallback) => {
    const hasRunRef = useRef(false)

    useEffect(() => {
        if (hasRunRef.current) {
            return
        }

        hasRunRef.current = true
        effect()
    }, []) // eslint-disable-line react-hooks/exhaustive-deps
}
