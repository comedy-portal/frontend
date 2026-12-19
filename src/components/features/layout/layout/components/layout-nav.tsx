'use client'

import ScrollContainer from 'react-indiana-drag-scroll'

import classNames from 'classnames'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import 'react-indiana-drag-scroll/dist/style.css'

export type LayoutNavItem = {
    label: string
    href: string
    count?: number
}

type LayoutNavProps = {
    items: LayoutNavItem[]
    query?: string
}

export const LayoutNav = ({ items, query = '' }: LayoutNavProps) => {
    const pathname = usePathname().toLowerCase()

    const currentRoot = getFirstSegment(pathname)

    return (
        <div className="flex items-center gap-x-6">
            <nav className="min-w-0 flex-1">
                <ScrollContainer
                    hideScrollbars={false}
                    className="scrollbar-hidden relative flex gap-x-4 pb-5 shadow-[inset_0_-1px_0_0_var(--color-gray-300)]"
                >
                    {items.map(({ label, href, count }) => {
                        const target = href.toLowerCase()
                        const isActive = getLastSegment(pathname) === getLastSegment(target)
                        const shouldAppendQuery = query !== '' && currentRoot === getFirstSegment(target)

                        return (
                            <Link
                                key={`layout-nav-item-${href}`}
                                href={shouldAppendQuery ? `${href}?${query}` : href}
                                replace
                                aria-current={isActive ? 'page' : undefined}
                                className={classNames(
                                    'relative text-lg whitespace-nowrap text-gray-500 hover:text-gray-950',
                                    isActive
                                        ? 'text-gray-950 after:absolute after:-bottom-5 after:left-0 after:h-px after:w-full after:bg-gray-950'
                                        : null,
                                )}
                            >
                                {label}
                                {count === undefined ? null : (
                                    <span className="ml-1.5 text-sm text-gray-400">{count}</span>
                                )}
                            </Link>
                        )
                    })}
                </ScrollContainer>
            </nav>
        </div>
    )
}

const getFirstSegment = (path: string) => {
    return path.split('/').filter(Boolean)[0] ?? ''
}

const getLastSegment = (path: string) => {
    return path.split('/').filter(Boolean).pop()
}
