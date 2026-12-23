import { ReactNode } from 'react'

import { TrophyIcon } from 'lucide-react'

import Link from 'next/link'

type LandingTopBannerProps = {
    children?: ReactNode
    title: ReactNode
    text: ReactNode
    buttonUrl: string
    buttonText: string
}

export const LandingTopBanner = ({ children, title, text, buttonUrl, buttonText }: LandingTopBannerProps) => {
    return (
        <section className="flex flex-col items-center rounded-lg bg-[url('/images/top-banner-bg-mobile.svg')] bg-top bg-no-repeat px-4 py-8 text-center sm:bg-[url('/images/top-banner-bg.svg')] sm:px-8">
            <h2 className="mb-2 text-2xl font-semibold">{title}</h2>
            <p className="mb-5">{text}</p>

            {children}

            <Link
                href={buttonUrl}
                className="inline-flex h-10 items-center justify-center gap-x-2 rounded-lg bg-gray-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950"
            >
                <TrophyIcon size={18} aria-hidden />
                {buttonText}
            </Link>
        </section>
    )
}
