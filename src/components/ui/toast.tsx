import { ReactNode } from 'react'

import classNames from 'classnames'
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
        <div className="flex items-start gap-2 rounded-lg bg-white p-4 text-sm shadow-lg">
            <IconComponent size={20} className={classNames('shrink-0', className)} />
            <div className="min-w-0 flex-1 space-y-1 wrap-break-word">
                <div className="font-semibold">{title}</div>
                {message ? <div className="text-gray-500">{message}</div> : null}
            </div>
            <button
                type="button"
                aria-label="Закрыть"
                className="touch-area relative flex h-5 shrink-0 cursor-pointer items-center text-gray-400 hover:text-gray-950"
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
    // On a phone turned sideways the right edge may be under the camera cutout, together with the close buttons
    return (
        <div className="fixed top-4 right-[max(1rem,env(safe-area-inset-right))] left-4 z-50 flex flex-col gap-4 sm:left-auto sm:w-96">
            {children}
        </div>
    )
}
