import classNames from 'classnames'

type UserSidebarStatRowProps = {
    label: string
    value: number
    variant?: 'main' | 'sub'
}

export const UserSidebarStatRow = ({ label, value, variant = 'main' }: UserSidebarStatRowProps) => {
    const isMain = variant === 'main'

    return (
        <li
            className={classNames('flex items-center justify-between gap-x-1', isMain ? null : 'text-sm text-gray-500')}
        >
            <div className="whitespace-nowrap">{label}</div>

            <div
                className={classNames(
                    'mt-1 min-w-2 grow border-dotted',
                    isMain ? 'h-1.25 border-b-2 border-black/40' : 'h-1 border-b border-black/25',
                )}
            />

            <div className={classNames('shrink-0 font-semibold', isMain ? 'text-xl' : null)}>{value}</div>
        </li>
    )
}
