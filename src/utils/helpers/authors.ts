import { buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { IComedianBaseData, IGroupBaseData } from '@/utils/types/common'

type AuthorLink = {
    name: string
    url: string
}

type ContentAuthors = {
    comedians: IComedianBaseData[]
    group: IGroupBaseData | null
}

// Section: Names

export const formatComedianName = (comedian: Pick<IComedianBaseData, 'name' | 'surname' | 'isAgent'>): string => {
    return `${comedian.name} ${comedian.surname}${comedian.isAgent ? '\u00A0*' : ''}`
}

// Section: Content authors

export const getAuthorDisplayNameForContent = ({ comedians, group }: ContentAuthors): AuthorLink | undefined => {
    if (group) {
        return { name: group.name, url: buildGroupUrl(group.slug) }
    }

    const [first, ...rest] = comedians

    if (!first) {
        return undefined
    }

    return {
        name: rest.length > 0 ? `${formatComedianName(first)}, +${rest.length}` : formatComedianName(first),
        url: buildComedianUrl(first.slug),
    }
}

export const getAuthorsDisplayNamesForContent = ({ comedians, group }: ContentAuthors): AuthorLink[] => {
    if (group) {
        return [{ name: group.name, url: buildGroupUrl(group.slug) }]
    }

    return comedians.map(comedian => ({ name: formatComedianName(comedian), url: buildComedianUrl(comedian.slug) }))
}
