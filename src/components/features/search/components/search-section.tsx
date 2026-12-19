import { ReactNode } from 'react'

import Link from 'next/link'

type SearchSectionProps = {
    children: ReactNode
    title: string
    total: number
    moreHref?: string
}

export const SearchSection = ({ children, title, total, moreHref }: SearchSectionProps) => {
    return (
        <section className="flex flex-col gap-y-6">
            <div className="flex items-baseline justify-between gap-x-4">
                <h2 className="text-2xl font-semibold">
                    {title}
                    <span className="ml-2 text-base font-normal text-gray-400">{total}</span>
                </h2>
                {moreHref ? (
                    <Link href={moreHref} className="text-sm text-nowrap text-blue-500 hover:text-blue-700">
                        Показать все
                    </Link>
                ) : null}
            </div>
            {children}
        </section>
    )
}
