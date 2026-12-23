import { buildTopSpecialUrl } from '@/utils/helpers/urls'
import { ContentEntity } from '@/utils/types/content'

import { LandingTopBanner } from './landing-top-banner'
import { LandingTopWinnersCard } from './landing-top-winners-card'

type LandingTopWinnersProps = {
    year: number
    winners: ContentEntity[]
    articleUrl: string | null
}

export const LandingTopWinners = ({ year, winners, articleUrl }: LandingTopWinnersProps) => {
    return (
        <LandingTopBanner
            title={<>Победители топа спешлов {year}&nbsp;года</>}
            text={<>Три лучших сольных концерта года по&nbsp;оценкам зрителей.</>}
            buttonUrl={articleUrl ?? buildTopSpecialUrl(year)}
            buttonText={articleUrl ? 'Подробнее о победителях' : 'Смотреть весь топ'}
        >
            <ol className="mb-6 grid w-full gap-3 text-left sm:grid-cols-3 sm:gap-6">
                {winners.map((content, index) => (
                    <li key={`top-winner-${content.id}`}>
                        <LandingTopWinnersCard content={content} place={index + 1} />
                    </li>
                ))}
            </ol>
        </LandingTopBanner>
    )
}
