'use client'

import { useSearchParams } from 'next/navigation'

import { LayoutNav, LayoutNavItem } from './layout-nav'

type LayoutNavWithQueryProps = {
    items: LayoutNavItem[]
}

// Reads the search params, so it is rendered inside a Suspense boundary
export const LayoutNavWithQuery = ({ items }: LayoutNavWithQueryProps) => {
    const searchParams = useSearchParams()

    return <LayoutNav items={items} query={searchParams.toString()} />
}
