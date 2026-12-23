import { buildTopSpecialUrl } from '@/utils/helpers/urls'

import { LandingTopBanner } from './landing-top-banner'

type LandingTopEntryPointProps = {
    year: number
}

export const LandingTopEntryPoint = ({ year }: LandingTopEntryPointProps) => {
    return (
        <LandingTopBanner
            title={<>Топ спешлов {year}&nbsp;года</>}
            text={<>Лучшие сольные концерты года по&nbsp;оценкам зрителей.</>}
            buttonUrl={buildTopSpecialUrl(year)}
            buttonText="Смотреть топ"
        />
    )
}
