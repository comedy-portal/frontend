import Link from 'next/link'

import { buildTopSpecialUrl } from '@/utils/helpers/urls'

type LandingTopEntryPointProps = {
    year: number
}

export const LandingTopEntryPoint = ({ year }: LandingTopEntryPointProps) => {
    return (
        <Link
            href={buildTopSpecialUrl(year)}
            className="flex h-20 items-center justify-center rounded-2xl bg-[url('/images/top-entry-point-bg.png')] bg-cover bg-top px-4 text-center text-lg font-semibold text-white md:text-2xl"
            target="_blank"
        >
            Топ спешлов {year}&nbsp;года
        </Link>
    )
}
