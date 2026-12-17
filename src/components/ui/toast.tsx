'use client'

import { ReactNode } from 'react'

import { CircleCheckIcon, CircleXIcon, XIcon } from 'lucide-react'

import { useTimeout } from '@/utils/hooks/use-timeout'

const TOAST_DURATION_MS = 5000

type ToastProps = {
    variant: 'success' | 'error'
    title: string
    message?: string
    onClose: () => void
}

export const Toast = ({ variant, title, message, onClose }: ToastProps) => {
    useTimeout(onClose, TOAST_DURATION_MS)

    return (
        <div className="relative rounded-lg bg-white p-4 pr-16 text-sm shadow-lg" onClick={onClose}>
            <div className="flex items-start gap-2">
                {variant === 'success' ? (
                    <div className="text-green-400">
                        <CircleCheckIcon />
                    </div>
                ) : null}
                {variant === 'error' ? (
                    <div className="text-red-400">
                        <CircleXIcon />
                    </div>
                ) : null}
                <div className="space-y-1 text-sm">
                    <div className="font-bold">{title}</div>
                    {message ? <div className="text-gray-500">{message}</div> : null}
                </div>
            </div>
            <button
                type="button"
                aria-label="Закрыть"
                className="absolute top-4 right-4 cursor-pointer text-gray-400 hover:text-gray-950"
                onClick={onClose}
            >
                <XIcon size={16} />
            </button>
        </div>
    )
}

type ToastContainerProps = {
    children: ReactNode
}

export const ToastContainer = ({ children }: ToastContainerProps) => {
    return <div className="fixed top-4 right-4 left-4 z-50 flex flex-col gap-4 sm:left-auto sm:w-96">{children}</div>
}
