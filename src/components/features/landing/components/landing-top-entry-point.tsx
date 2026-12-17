import Link from 'next/link'

import { CURRENT_TOP_SPECIAL_YEAR } from '@/utils/constants'
import { buildTopSpecialUrl } from '@/utils/helpers/urls'

export const LandingTopEntryPoint = () => {
    return (
        <Link
            href={buildTopSpecialUrl(CURRENT_TOP_SPECIAL_YEAR)}
            className="flex h-20 items-center justify-center rounded-2xl bg-[url('/images/top-entry-point-bg.png')] bg-cover bg-center bg-top px-4 text-center text-lg font-bold text-white md:text-2xl"
            target="_blank"
        >
            Топ спешлов {CURRENT_TOP_SPECIAL_YEAR}&nbsp;года
        </Link>
    )
}
