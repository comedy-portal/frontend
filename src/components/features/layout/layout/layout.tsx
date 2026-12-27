import { ReactNode, Suspense } from 'react'

import classNames from 'classnames'

import { LayoutNav, LayoutNavItem } from './components/layout-nav'
import { LayoutNavWithQuery } from './components/layout-nav-with-query'

type LayoutProps = {
    children: ReactNode
    title: string
    size: 'sm' | 'lg'
    nav?: LayoutNavItem[]
    sidebar?: {
        component: ReactNode
        shouldShowOnMobile?: boolean
    }
    shouldPreserveQuery?: boolean
}

export const Layout = ({ children, title, size, nav, sidebar, shouldPreserveQuery }: LayoutProps) => {
    return (
        <div className="wrapper flex gap-x-12 pt-12 pb-24">
            <div className={classNames('flex-1 shrink-0', size === 'sm' ? 'inner-wrapper-sm' : 'inner-wrapper-lg')}>
                <div className="mb-6 space-y-6">
                    <h1 className="text-4xl font-semibold sm:text-3xl">{title}</h1>
                    {sidebar?.shouldShowOnMobile ? (
                        <div className="mb-12 block lg:hidden">{sidebar.component}</div>
                    ) : null}
                    {nav && nav.length > 0 && shouldPreserveQuery ? (
                        <Suspense fallback={<LayoutNav items={nav} />}>
                            <LayoutNavWithQuery items={nav} />
                        </Suspense>
                    ) : null}
                    {nav && nav.length > 0 && !shouldPreserveQuery ? <LayoutNav items={nav} /> : null}
                </div>
                {children}
            </div>

            {sidebar ? (
                <div className="hidden shrink-0 flex-col gap-y-12 pt-16 md:flex-row md:gap-x-6 lg:block lg:w-75 lg:flex-col xl:w-92">
                    {sidebar.component}
                </div>
            ) : null}
        </div>
    )
}
