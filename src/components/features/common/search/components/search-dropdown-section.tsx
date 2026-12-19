import { ReactNode } from 'react'

type SearchDropdownSectionProps = {
    children: ReactNode
    title: string
    total: number
}

export const SearchDropdownSection = ({ children, title, total }: SearchDropdownSectionProps) => {
    return (
        <div role="group" aria-label={title}>
            <div className="flex items-baseline justify-between gap-x-2 p-2 text-sm text-gray-500">
                <span>{title}</span>
                <span className="text-xs">{total}</span>
            </div>
            {children}
        </div>
    )
}
