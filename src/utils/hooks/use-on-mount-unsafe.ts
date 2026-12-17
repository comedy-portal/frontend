import { EffectCallback, useEffect, useRef } from 'react'

// Runs the effect once even under React Strict Mode, which mounts components twice in development.
// Used for one-time requests such as consuming an email token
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
