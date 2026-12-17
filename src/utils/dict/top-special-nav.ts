import { TOP_SPECIAL_YEARS } from '@/utils/constants'
import { buildTopSpecialUrl } from '@/utils/helpers/urls'

// Shown in this order: the years from newest to oldest, then all time
export const TOP_SPECIAL_NAV = [
    ...TOP_SPECIAL_YEARS.map(year => ({ label: String(year), href: buildTopSpecialUrl(year) })),
    { label: 'За всё время', href: buildTopSpecialUrl() },
]
