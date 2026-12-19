import { ReactNode } from 'react'

import { CircleCheckIcon, CircleXIcon, LucideIcon, XIcon } from 'lucide-react'

import { useTimeout } from '@/utils/hooks/use-timeout'

const TOAST_DURATION_MS = 5000

export type ToastVariant = 'success' | 'error'

const VARIANT_ICONS: Record<ToastVariant, { IconComponent: LucideIcon; className: string }> = {
    success: { IconComponent: CircleCheckIcon, className: 'text-green-400' },
    error: { IconComponent: CircleXIcon, className: 'text-red-400' },
}

type ToastProps = {
    variant: ToastVariant
    title: string
    message?: string
    onClose: () => void
}

export const Toast = ({ variant, title, message, onClose }: ToastProps) => {
    const { IconComponent, className } = VARIANT_ICONS[variant]

    useTimeout(onClose, TOAST_DURATION_MS)

    return (
        <div className="relative rounded-lg bg-white p-4 pr-16 text-sm shadow-lg">
            <div className="flex items-start gap-2">
                <div className={className}>
                    <IconComponent />
                </div>
                <div className="space-y-1 text-sm">
                    <div className="font-semibold">{title}</div>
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
