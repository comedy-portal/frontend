import { ReactNode, SyntheticEvent, useEffect, useEffectEvent, useLayoutEffect, useRef } from 'react'

import { useScrollLock } from 'usehooks-ts'

// The `lg` breakpoint, where the desktop header replaces the mobile one
const DESKTOP_MEDIA_QUERY = '(min-width: 64rem)'

type HeaderMobilePanelProps = {
    children: ReactNode
    label: string
    onClose: () => void
}

// A full-screen modal: the native dialog keeps the focus inside, closes on Escape and returns the focus to its button
export const HeaderMobilePanel = ({ children, label, onClose }: HeaderMobilePanelProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null)

    const onDesktop = useEffectEvent(onClose)

    // Before paint and within the tap, otherwise iOS does not open the keyboard for the focused field
    useLayoutEffect(() => {
        const dialog = dialogRef.current

        dialog?.showModal()
        return () => dialog?.close()
    }, [])

    // A rotated tablet gets the desktop header, and a hidden modal would keep the page blocked
    useEffect(() => {
        const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY)
        const handleCloseOnDesktop = () => onDesktop()

        mediaQuery.addEventListener('change', handleCloseOnDesktop)
        return () => mediaQuery.removeEventListener('change', handleCloseOnDesktop)
    }, [])

    useScrollLock()

    // The event comes later than `close()`: after the double effect run of Strict Mode the dialog is open again
    const handleSyncClosed = (event: SyntheticEvent<HTMLDialogElement>) => {
        if (!event.currentTarget.open) {
            onClose()
        }
    }

    return (
        <dialog
            ref={dialogRef}
            aria-label={label}
            className="fixed inset-0 h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-gray-950 text-gray-950"
            onClose={handleSyncClosed}
        >
            {children}
        </dialog>
    )
}
