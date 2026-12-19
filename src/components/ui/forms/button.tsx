import { ButtonHTMLAttributes } from 'react'

import classNames from 'classnames'
import { LoaderCircleIcon } from 'lucide-react'

const BASE_CLASSES = 'cursor-pointer rounded-lg font-semibold focus:outline-none disabled:cursor-no-drop'

const SIZE_CLASSES = {
    sm: 'h-8 px-4 text-xs',
    md: 'h-10 px-6 text-sm',
    lg: 'h-12 px-8 text-base',
}

const VARIANT_CLASSES = {
    primary: {
        default: 'bg-gray-700 text-white enabled:hover:bg-gray-950',
        danger: 'bg-red-500 text-white enabled:hover:bg-red-600',
    },
    outline: {
        default: 'border border-gray-700 text-gray-700 enabled:hover:border-gray-950 enabled:hover:text-gray-950',
        danger: 'border border-red-500 text-red-500 enabled:hover:border-red-600 enabled:hover:text-red-600',
    },
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    size?: 'sm' | 'md' | 'lg'
    variant?: 'primary' | 'outline'
    intent?: 'default' | 'danger'
    isLoading?: boolean
}

// `type` defaults to "button": a button inside a form must not submit it unless asked to
export const Button = ({
    size = 'md',
    variant = 'primary',
    intent = 'default',
    type = 'button',
    isLoading = false,
    disabled,
    className,
    children,
    ...buttonProps
}: ButtonProps) => {
    return (
        <button
            {...buttonProps}
            type={type}
            disabled={disabled || isLoading}
            aria-busy={isLoading}
            className={classNames(
                BASE_CLASSES,
                SIZE_CLASSES[size],
                VARIANT_CLASSES[variant][intent],
                // A loading button stays readable, so the spinner is visible
                isLoading ? 'inline-flex items-center justify-center gap-x-2 opacity-70' : 'disabled:opacity-30',
                className,
            )}
        >
            {isLoading ? <LoaderCircleIcon size={16} className="shrink-0 animate-spin" aria-hidden /> : null}
            {children}
        </button>
    )
}
