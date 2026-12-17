'use client'

import { ReactNode, createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

import { Toast, ToastContainer } from '@/components/ui/toast'

type ToastVariant = 'success' | 'error'

type ToastItem = {
    id: number
    variant: ToastVariant
    title: string
    message?: string
}

type ToastContextValue = {
    success: (title: string, message?: string) => void
    error: (title: string, message?: string) => void
}

type ToastProviderProps = {
    children: ReactNode
}

const ToastContext = createContext<ToastContextValue | null>(null)

export const useToast = (): ToastContextValue => {
    const context = useContext(ToastContext)

    if (!context) {
        throw new Error('useToast must be used within a ToastProvider')
    }

    return context
}

export const ToastProvider = ({ children }: ToastProviderProps) => {
    // A counter instead of Date.now(): two toasts shown in the same millisecond got the same id
    const nextIdRef = useRef(0)

    const [toasts, setToasts] = useState<ToastItem[]>([])

    const show = useCallback((variant: ToastVariant, title: string, message?: string) => {
        nextIdRef.current += 1
        const id = nextIdRef.current
        setToasts(currentToasts => [...currentToasts, { id, variant, title, message }])
    }, [])

    const value = useMemo(
        () => ({
            success: (title: string, message?: string) => show('success', title, message),
            error: (title: string, message?: string) => show('error', title, message),
        }),
        [show],
    )

    const handleCloseToast = (id: number) => {
        setToasts(currentToasts => currentToasts.filter(toast => toast.id !== id))
    }

    return (
        <ToastContext.Provider value={value}>
            {children}
            <ToastContainer>
                {toasts.map(toast => (
                    <Toast
                        key={`toast-${toast.id}`}
                        variant={toast.variant}
                        title={toast.title}
                        message={toast.message}
                        onClose={() => handleCloseToast(toast.id)}
                    />
                ))}
            </ToastContainer>
        </ToastContext.Provider>
    )
}
