import { buildTopSpecialUrl } from '@/utils/helpers/urls'

export type TopSpecialAward = {
    year: number
    place: 1 | 2 | 3
}

const AWARD_NAME_REGEX = /^(\d{4})-top-special-([123])$/

// Section: Years, they come from the backend settings, newest first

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

// Section: Awards

// `2026-top-special-1` is the first place of the 2026 top, the backend gives such names to the awards
export const parseTopSpecialAward = (name: string): TopSpecialAward | null => {
    const [, year, place] = name.match(AWARD_NAME_REGEX) ?? []

    if (!year || !place) {
        return null
    }

    return { year: Number(year), place: Number(place) as TopSpecialAward['place'] }
}
