import { ReactNode } from 'react'

import type { Metadata } from 'next'

import { SiteLogo } from '@/components/features/common/site-logo'

export const metadata: Metadata = {
    robots: { index: false, follow: false },
}

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-950 p-4 sm:p-16">
            <div className="space-y-4">
                <SiteLogo />
                <div className="box-content flex flex-col items-center gap-y-8 rounded-2xl bg-white px-8 py-16 sm:w-104 sm:p-16">
                    {children}
                </div>
            </div>
        </div>
    )
}
