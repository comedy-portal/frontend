import { buildTopSpecialUrl } from '@/utils/helpers/urls'

// Top-special years come from the backend settings, newest first

export const getCurrentTopSpecialYear = (years: number[]): number => {
    return years[0]
}

export const isTopSpecialYear = (years: number[], year: number): boolean => {
    return years.includes(year)
}

export const buildTopSpecialNav = (years: number[]) => {
    return [
        ...years.map(year => ({ label: String(year), href: buildTopSpecialUrl(year) })),
        { label: 'За всё время', href: buildTopSpecialUrl() },
    ]
}
