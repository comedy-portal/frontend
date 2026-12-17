'use client'

import { useSearchParams } from 'next/navigation'

import { LayoutNav, LayoutNavItem } from './layout-nav'

type LayoutNavWithQueryProps = {
    items: LayoutNavItem[]
}

export const LayoutNavWithQuery = ({ items }: LayoutNavWithQueryProps) => {
    const searchParams = useSearchParams()

    return <LayoutNav items={items} query={searchParams.toString()} />
}
