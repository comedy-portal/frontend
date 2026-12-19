import { useEffect, useEffectEvent } from 'react'

// `/` and Cmd+K (Ctrl+K) focus the search field, unless `/` is typed into another field
export const useSearchShortcut = (isEnabled: boolean, onFocus: () => void) => {
    const onKeydown = useEffectEvent((event: KeyboardEvent) => {
        // Browser autofill dispatches keydown events without a key
        const key = typeof event.key === 'string' ? event.key.toLowerCase() : ''
        const isSlash = key === '/' && !isEditableTarget(event.target)
        const isCommandK = key === 'k' && (event.metaKey || event.ctrlKey)

        if (isSlash || isCommandK) {
            event.preventDefault()
            onFocus()
        }
    })

    useEffect(() => {
        if (!isEnabled) {
            return
        }

        const handleFocusSearch = (event: KeyboardEvent) => onKeydown(event)

        window.addEventListener('keydown', handleFocusSearch)
        return () => window.removeEventListener('keydown', handleFocusSearch)
    }, [isEnabled])
}

const isEditableTarget = (target: EventTarget | null): boolean => {
    return (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable)
    )
}
