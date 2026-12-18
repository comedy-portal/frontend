import { WEBSITE_DOMAIN } from '@/utils/constants'
import { ContentType } from '@/utils/enums/common'

// Absolute

export const buildAbsoluteUrl = (path: string): string => {
    return new URL(path, WEBSITE_DOMAIN).toString()
}

// Content

export const buildContentTypeUrl = (type: ContentType | string): string => {
    return `/content/${type.toLowerCase()}`
}

export const buildContentUrl = (type: ContentType | string, id: number): string => {
    return `${buildContentTypeUrl(type)}/${id}`
}

// Authors

export const buildComedianUrl = (slug: string): string => {
    return `/comedians/${slug}`
}

export const buildGroupUrl = (slug: string): string => {
    return `/comedians/groups/${slug}`
}

// Venues

export const buildVenueUrl = (slug: string): string => {
    return `/venues/${slug}`
}

// Blog

export const buildArticleUrl = (slug: string): string => {
    return `/blog/${slug}`
}

// Users

export const buildUserUrl = (username: string): string => {
    return `/users/${username}`
}

export const buildUserNav = (username: string) => {
    return [
        { label: 'Оценки', href: buildUserUrl(username) },
        { label: 'Избранное', href: `${buildUserUrl(username)}/watchlists` },
    ]
}

// Top specials

export const buildTopSpecialUrl = (year?: number): string => {
    return year ? `/top-special/${year}` : '/top-special'
}

// Maps

export const YANDEX_MAPS_ZOOM = 18

export const buildYandexMapsUrl = (lat: number, lng: number): string => {
    return `https://yandex.ru/maps/?ll=${lng}%2C${lat}&z=${YANDEX_MAPS_ZOOM}&pt=${lng},${lat}`
}
