import { ReactNode } from 'react'

import classNames from 'classnames'

type SettingsBlockProps = {
    children: ReactNode
    title: string
    actionLabel: string
    isDanger?: boolean
    onAction: () => void
}

export const SettingsBlock = ({ children, title, actionLabel, isDanger, onAction }: SettingsBlockProps) => {
    return (
        <div className="flex flex-col gap-y-4 border-t border-gray-200 py-8 last:border-b">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{title}</h2>
                <button
                    type="button"
                    className={classNames(
                        'cursor-pointer text-sm font-medium',
                        isDanger ? 'text-red-400 hover:text-red-500' : 'text-gray-500 hover:text-gray-950',
                    )}
                    onClick={onAction}
                >
                    {actionLabel}
                </button>
            </div>
            <div className="text-sm text-gray-500">{children}</div>
        </div>
    )
}
