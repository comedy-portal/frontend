import { TrophyIcon } from 'lucide-react'

import Link from 'next/link'

import { buildTopSpecialUrl } from '@/utils/helpers/urls'

type LandingTopEntryPointProps = {
    year: number
}

export const LandingTopEntryPoint = ({ year }: LandingTopEntryPointProps) => {
    return (
        <section className="flex flex-col items-center rounded-lg bg-[url('/images/top-banner-bg-mobile.svg')] bg-top bg-no-repeat px-4 py-8 text-center sm:bg-[url('/images/top-banner-bg.svg')]">
            <h2 className="mb-2 text-2xl font-semibold">Топ спешлов {year}&nbsp;года</h2>
            <p className="mb-5">Лучшие сольные концерты года по&nbsp;оценкам зрителей.</p>

            <Link
                href={buildTopSpecialUrl(year)}
                className="inline-flex h-10 items-center justify-center gap-x-2 rounded-lg bg-gray-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950"
                target="_blank"
            >
                <TrophyIcon size={18} aria-hidden />
                Смотреть топ
            </Link>
        </section>
    )
}
