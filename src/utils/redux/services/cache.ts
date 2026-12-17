import { defaultSerializeQueryArgs } from '@reduxjs/toolkit/query'

type SerializeQueryArgsOptions<T> = Omit<Parameters<typeof defaultSerializeQueryArgs>[0], 'queryArgs'> & {
    queryArgs: T
}

// Section: Infinite lists

// One cache entry per endpoint and set of filters: the cursor only selects the page appended to it
export const serializeArgsWithoutCursor = <T extends { cursor?: number }>({
    queryArgs,
    endpointDefinition,
    endpointName,
}: SerializeQueryArgsOptions<T>) => {
    const { cursor: _cursor, ...filters } = queryArgs

    return defaultSerializeQueryArgs({ queryArgs: filters, endpointDefinition, endpointName })
}

export const mergeCursorPage = <T extends { items: unknown[] }>(
    currentCache: T,
    newResponse: T,
    { arg }: { arg: { cursor?: number } },
): T => {
    if (arg.cursor === undefined) {
        return newResponse
    }

    return { ...newResponse, items: [...currentCache.items, ...newResponse.items] }
}

export const hasQueryArgsChanged = ({ currentArg, previousArg }: { currentArg: unknown; previousArg: unknown }) => {
    return JSON.stringify(currentArg) !== JSON.stringify(previousArg)
}

// Section: Tags

// A rating or a watchlist change shows in content lists, tops, trends, the content page, comedians, groups and watchlists
export const getContentUserDataTags = (contentId: number) => {
    return [
        { type: 'Content', id: 'LIST' },
        { type: 'Content', id: 'TOP' },
        { type: 'Content', id: 'TRENDS' },
        { type: 'Content', id: contentId },
        { type: 'Comedians' },
        { type: 'Groups' },
        { type: 'Watchlist', id: 'LIST' },
    ] as const
}
