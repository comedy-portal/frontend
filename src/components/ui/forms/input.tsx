'use client'

import { InputHTMLAttributes, Ref } from 'react'

import classNames from 'classnames'
import { TriangleAlertIcon } from 'lucide-react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    ref?: Ref<HTMLInputElement | null>
    error?: string
}

export const Input = ({ ref, error, className, ...inputProps }: InputProps) => {
    return (
        <div>
            <div className="relative">
                <input
                    {...inputProps}
                    ref={ref}
                    aria-invalid={error ? true : undefined}
                    className={classNames(
                        'h-10 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm focus:outline-none disabled:cursor-no-drop disabled:opacity-30',
                        error ? 'border-red-500 pr-10' : 'hover:border-gray-400 focus:border-gray-400',
                        className,
                    )}
                />

                {error ? (
                    <TriangleAlertIcon
                        size={16}
                        className="absolute top-1/2 right-4 -translate-y-1/2 transform text-red-500"
                    />
                ) : null}
            </div>

            {error ? <div className="mt-1 text-xs text-red-500">{error}</div> : null}
        </div>
    )
}
