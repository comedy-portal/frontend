import { buildComedianUrl, buildGroupUrl } from '@/utils/helpers/urls'
import { ComedianBase, GroupBase } from '@/utils/types/common'

export type AuthorLink = {
    name: string
    url: string
}

type ContentAuthors = {
    comedians: ComedianBase[]
    group: GroupBase | null
}

// Section: Names

const AGENT_MARK = '\u00A0*'

// Without the mark of a foreign agent: metadata, structured data, alt texts
export const getComedianFullName = (comedian: Pick<ComedianBase, 'name' | 'surname'>): string => {
    return `${comedian.name} ${comedian.surname}`
}

export const formatComedianName = (comedian: Pick<ComedianBase, 'name' | 'surname' | 'isAgent'>): string => {
    return `${getComedianFullName(comedian)}${comedian.isAgent ? AGENT_MARK : ''}`
}

export const stripAgentMark = (name: string): string => {
    return name.endsWith(AGENT_MARK) ? name.slice(0, -AGENT_MARK.length) : name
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
