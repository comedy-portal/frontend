import { BookmarkIcon, LucideIcon, SettingsIcon, StarIcon, UsersIcon } from 'lucide-react'

import { getCurrentTopSpecialYear } from '@/utils/helpers/top-specials'
import {
    CONTENT_SUBMIT_URL,
    buildTopSpecialUrl,
    buildUserSettingsUrl,
    buildUserSubscriptionsUrl,
    buildUserUrl,
    buildUserWatchlistsUrl,
} from '@/utils/helpers/urls'

type HeaderNavItem = {
    label: string
    href: string
    isHighlighted?: boolean
}

type HeaderUserNavItem = {
    label: string
    href: string
    IconComponent: LucideIcon
}

export const buildHeaderNav = (topSpecialYears: number[]): HeaderNavItem[] => {
    return [
        {
            label: 'Топ спешлов',
            href: buildTopSpecialUrl(getCurrentTopSpecialYear(topSpecialYears)),
            isHighlighted: true,
        },
        { label: 'Контент', href: '/content' },
        { label: 'Комики', href: '/comedians' },
        { label: 'Блог', href: '/blog' },
    ]
}

export const buildHeaderUserNav = (username: string): HeaderUserNavItem[] => {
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
    if (pathname === CONTENT_SUBMIT_URL) {
        return false
    }

    return getSection(href) === getSection(pathname)
}

const getSection = (path: string): string => {
    return path.split('/')[1]
}
