'use client'

import { Ref, TextareaHTMLAttributes } from 'react'

import classNames from 'classnames'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    ref?: Ref<HTMLTextAreaElement | null>
    error?: string
}

export const Textarea = ({ ref, error, className, ...textareaProps }: TextareaProps) => {
    const characterCount = typeof textareaProps.value === 'string' ? textareaProps.value.trim().length : 0

    return (
        <div className={className}>
            <div className="relative">
                {textareaProps.maxLength ? (
                    <div className="absolute -top-7 right-0 text-xs text-gray-500">
                        {characterCount} / {textareaProps.maxLength}
                    </div>
                ) : null}

                <textarea
                    {...textareaProps}
                    ref={ref}
                    aria-invalid={error ? true : undefined}
                    className={classNames(
                        'w-full resize-none rounded-lg border border-gray-300 bg-white p-3 align-top focus:outline-none disabled:cursor-no-drop disabled:opacity-30',
                        error ? 'border-red-500' : 'hover:border-gray-400 focus:border-gray-400',
                    )}
                />
            </div>

            {error ? <div className="mt-1 text-xs text-red-500">{error}</div> : null}
        </div>
    )
}
