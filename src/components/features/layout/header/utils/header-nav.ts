import {
    BookmarkIcon,
    ClapperboardIcon,
    LucideIcon,
    MicVocalIcon,
    NewspaperIcon,
    SettingsIcon,
    StarIcon,
    TrophyIcon,
    UsersIcon,
} from 'lucide-react'

import { getCurrentTopSpecialYear } from '@/utils/helpers/top-specials'
import {
    buildTopSpecialUrl,
    buildUserSettingsUrl,
    buildUserSubscriptionsUrl,
    buildUserUrl,
    buildUserWatchlistsUrl,
} from '@/utils/helpers/urls'

export type HeaderNavItem = {
    label: string
    href: string
    IconComponent: LucideIcon
    isHighlighted?: boolean
}

export const buildHeaderNav = (topSpecialYears: number[]): HeaderNavItem[] => {
    return [
        {
            label: 'Топ спешлов',
            href: buildTopSpecialUrl(getCurrentTopSpecialYear(topSpecialYears)),
            IconComponent: TrophyIcon,
            isHighlighted: true,
        },
        { label: 'Контент', href: '/content', IconComponent: ClapperboardIcon },
        { label: 'Комики', href: '/comedians', IconComponent: MicVocalIcon },
        { label: 'Блог', href: '/blog', IconComponent: NewspaperIcon },
    ]
}

export const buildHeaderUserNav = (username: string): HeaderNavItem[] => {
    return [
        { label: 'Оценки', href: buildUserUrl(username), IconComponent: StarIcon },
        { label: 'Избранное', href: buildUserWatchlistsUrl(username), IconComponent: BookmarkIcon },
        { label: 'Подписки', href: buildUserSubscriptionsUrl(username), IconComponent: UsersIcon },
        { label: 'Настройки', href: buildUserSettingsUrl(username), IconComponent: SettingsIcon },
    ]
}

// A section stays marked on its inner pages: the top of any year, a page of one comedian
export const isHeaderNavItemActive = (href: string, pathname: string): boolean => {
    // The form is opened by its own button and is not a part of the catalog
    if (pathname === '/content/submit') {
        return false
    }

    return getSection(href) === getSection(pathname)
}

const getSection = (path: string): string => {
    return path.split('/')[1]
}
