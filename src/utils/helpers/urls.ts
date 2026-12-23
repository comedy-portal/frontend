import { WEBSITE_DOMAIN } from '@/utils/constants'
import { ContentType } from '@/utils/enums/common'

// The current domain and the one before it, which older texts in the database still link to
const SITE_HOSTS = ['comedyportal.me', 'comedyportal.ru']
const ABSOLUTE_URL_REGEX = /^https?:\/\/(?:www\.)?([^/?#]+)(.*)$/i

// Absolute

export const buildAbsoluteUrl = (path: string): string => {
    return new URL(path, WEBSITE_DOMAIN).toString()
}

// `/blog/rating` for `https://comedyportal.me/blog/rating`, `null` for another site
export const getSitePath = (url: string): string | null => {
    const [, host, path] = url.match(ABSOLUTE_URL_REGEX) ?? []

    if (!host || !SITE_HOSTS.includes(host.toLowerCase())) {
        return null
    }

    // One leading slash: a path that starts with two is an address of another site
    return `/${path.replace(/^[/\\]+/, '')}`
}

// Content

export const buildContentTypeUrl = (type: ContentType | string): string => {
    return `/content/${type.toLowerCase()}`
}

export const buildContentUrl = (type: ContentType | string, id: number): string => {
    return `${buildContentTypeUrl(type)}/${id}`
}

export const CONTENT_REVIEWS_ANCHOR = 'reviews'

export const buildContentReviewsUrl = (type: ContentType | string, id: number): string => {
    return `${buildContentUrl(type, id)}#${CONTENT_REVIEWS_ANCHOR}`
}

// Authors

export const buildComedianUrl = (slug: string): string => {
    return `/comedians/${slug}`
}

export const buildGroupUrl = (slug: string): string => {
    return `/comedians/groups/${slug}`
}

// Blog

export const buildArticleUrl = (slug: string): string => {
    return `/blog/${slug}`
}

// Search

export type SearchTab = 'content' | 'comedians' | 'groups'

export const buildSearchTabPath = (tab?: SearchTab): string => {
    return tab ? `/search/${tab}` : '/search'
}

export const buildSearchUrl = (query: string, tab?: SearchTab): string => {
    return `${buildSearchTabPath(tab)}?${new URLSearchParams({ query }).toString()}`
}

// Users

export const NOTIFICATIONS_URL = '/me/notifications'

export const buildUserUrl = (username: string): string => {
    return `/users/${username}`
}

export const buildUserWatchlistsUrl = (username: string): string => {
    return `${buildUserUrl(username)}/watchlists`
}

export const buildUserSubscriptionsUrl = (username: string): string => {
    return `${buildUserUrl(username)}/subscriptions`
}

export const buildUserSettingsUrl = (username: string): string => {
    return `${buildUserUrl(username)}/settings`
}

// Subscriptions and settings are only the owner's tabs
export const buildUserNav = (username: string, isOwner: boolean) => {
    const publicNav = [
        { label: 'Оценки', href: buildUserUrl(username) },
        { label: 'Избранное', href: buildUserWatchlistsUrl(username) },
    ]

    if (!isOwner) {
        return publicNav
    }

    return [
        ...publicNav,
        { label: 'Подписки', href: buildUserSubscriptionsUrl(username) },
        { label: 'Настройки', href: buildUserSettingsUrl(username) },
    ]
}

// The pages that only the signed-in user sees: the notifications and the owner's tabs of the profile
export const isPersonalPage = (pathname: string): boolean => {
    return pathname === NOTIFICATIONS_URL || /^\/users\/[^/]+\/(subscriptions|settings)$/.test(pathname)
}

// Top specials

export const buildTopSpecialUrl = (year?: number): string => {
    return year ? `/top-special/${year}` : '/top-special'
}
