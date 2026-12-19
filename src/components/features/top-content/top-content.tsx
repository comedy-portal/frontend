import { ContentType } from '@/utils/enums/common'
import { GetTopContentResponse, GetTopContentTake } from '@/utils/redux/services/content/content.types'

import { TopContentFeed } from './components/top-content-feed'

type TopContentProps = {
    type: ContentType
    year?: number
    take: GetTopContentTake
    initialData: GetTopContentResponse
    isAuth: boolean
}

export const TopContent = ({ type, year, take, initialData, isAuth }: TopContentProps) => {
    return <TopContentFeed type={type} year={year} take={take} initialData={initialData} isAuth={isAuth} />
}
