'use client'

import { ReactNode, createContext, useCallback, useContext, useMemo, useState } from 'react'

import { Dialog } from '@/components/ui/dialog'
import { Keys } from '@/utils/enums/common'
import { useKeypress } from '@/utils/hooks/use-keypress'

type DialogContextValue = {
    open: (content: ReactNode) => void
    close: () => void
}

type DialogProviderProps = {
    children: ReactNode
}

const DialogContext = createContext<DialogContextValue | null>(null)

export const useDialog = (): DialogContextValue => {
    const context = useContext(DialogContext)

    if (!context) {
        throw new Error('useDialog must be used within a DialogProvider')
    }

    return context
}

export const DialogProvider = ({ children }: DialogProviderProps) => {
    const [content, setContent] = useState<ReactNode>(null)
    // A new key for every opening, so a dialog never keeps state from an earlier one
    const [contentKey, setContentKey] = useState(0)

    const open = useCallback((nextContent: ReactNode) => {
        setContent(nextContent)
        setContentKey(key => key + 1)
    }, [])

    const close = useCallback(() => {
        setContent(null)
    }, [])

    const value = useMemo(() => ({ open, close }), [open, close])

    useKeypress(Keys.ESCAPE, close)

    return (
        <DialogContext.Provider value={value}>
            {children}
            {content ? <Dialog key={`dialog-${contentKey}`} content={content} onClose={close} /> : null}
        </DialogContext.Provider>
    )
}
