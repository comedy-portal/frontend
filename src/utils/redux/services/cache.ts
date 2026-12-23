import { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit'

import { SubscriptionType } from '@/utils/enums/common'
import { api } from '@/utils/redux/services/api'
import { OwnDateMark, OwnReview, PaginatedResponse } from '@/utils/types/common'
import { ReviewEntity } from '@/utils/types/review'

type ApiState = Parameters<typeof api.util.selectInvalidatedBy>[0]
type CacheThunk<T> = (dispatch: ThunkDispatch<ApiState, unknown, UnknownAction>, getState: () => ApiState) => T
type PatchResult = { undo: () => void }
type Tag = Parameters<typeof api.util.selectInvalidatedBy>[1][number]

type ContentUserData = {
    reviews?: OwnReview[]
    watchlists?: OwnDateMark[]
}

type AuthorUserData = {
    id: number
    comedianSubscriptions?: OwnDateMark[]
    groupSubscriptions?: OwnDateMark[]
}

type AuthorPages = { pages: PaginatedResponse<AuthorUserData>[] }

const SUBSCRIPTION_TAG_TYPES = {
    [SubscriptionType.COMEDIAN]: 'Comedians',
    [SubscriptionType.GROUP]: 'Groups',
} as const

// Section: Infinite lists

// The cursor of a list is the id of its last loaded item: `0` (the first page) is sent as no cursor
export const CURSOR_PAGINATION = {
    initialPageParam: 0,
    getNextPageParam: <T extends { id: number }>(lastPage: PaginatedResponse<T>, allPages: PaginatedResponse<T>[]) => {
        const loadedQty = allPages.reduce((qty, page) => qty + page.items.length, 0)

        return loadedQty < lastPage.total ? lastPage.items.at(-1)?.id : undefined
    },
}

// Ranked lists (search) page by the count of loaded items
export const OFFSET_PAGINATION = {
    initialPageParam: 0,
    getNextPageParam: <T>(lastPage: PaginatedResponse<T>, allPages: PaginatedResponse<T>[]) => {
        const loadedQty = allPages.reduce((qty, page) => qty + page.items.length, 0)

        return loadedQty < lastPage.total ? loadedQty : undefined
    },
}

export const buildCursorParam = (pageParam: number) => {
    return pageParam === 0 ? undefined : pageParam
}

export const getLoadedItems = <T>(data?: { pages: PaginatedResponse<T>[] }) => {
    return data?.pages.flatMap(page => page.items)
}

// Section: Tags

// A rating or a watchlist change shows in content lists, tops, trends, the content page, comedians, groups and watchlists
export const getContentUserDataTags = (contentId: number) => {
    return [
        { type: 'Content', id: 'LIST' },
        { type: 'Content', id: 'TOP' },
        { type: 'Content', id: 'TRENDS' },
        { type: 'Content', id: 'RELATED' },
        { type: 'Content', id: 'SEARCH' },
        { type: 'Content', id: contentId },
        { type: 'Comedians' },
        { type: 'Groups' },
        { type: 'Watchlist', id: 'LIST' },
    ] as const
}

// The stats of every profile: the own profile counts the reviews and the watchlist
export const USER_PROFILE_TAG = { type: 'UserProfile' } as const

export const getSubscriptionTags = (type: SubscriptionType, id: number) => {
    return [
        { type: SUBSCRIPTION_TAG_TYPES[type], id },
        { type: 'Subscriptions', id: 'LIST' },
        { type: 'Notifications', id: 'LIST' },
    ] as const
}

// Section: Optimistic updates

// Changes the user's own data of one content in every cached query that shows it
export const patchContentUserData = (
    contentId: number,
    recipe: (content: ContentUserData) => void,
): CacheThunk<PatchResult[]> => {
    // Notifications show the bookmark, but a rating does not change them, so they are patched and not invalidated
    const tags = [...getContentUserDataTags(contentId), { type: 'Notifications', id: 'LIST' } as const]

    return patchCachedQueries(tags, draft => {
        visitContent(draft, contentId, recipe)
    })
}

// Changes a review in the profile lists and in the reviews of its content: the recipe gets all loaded pages of a list
export const patchReviewLists = (
    contentId: number,
    recipe: (pages: PaginatedResponse<ReviewEntity>[]) => void,
): CacheThunk<PatchResult[]> => {
    return patchCachedQueries(
        [
            { type: 'Reviews', id: 'LIST' },
            { type: 'ReviewsByContent', id: contentId },
        ],
        draft => {
            recipe((draft as { pages: PaginatedResponse<ReviewEntity>[] }).pages)
        },
    )
}

// The page of the author, the lists and the search results are patched and not refetched, like the watchlist in lists
export const patchSubscription = (type: SubscriptionType, id: number, isActive: boolean): CacheThunk<PatchResult[]> => {
    const marks = isActive ? [{ createdAt: new Date().toISOString() }] : []

    return (dispatch, getState) => {
        const authorTags = [id, 'LIST', 'SEARCH'].map(tagId => ({ type: SUBSCRIPTION_TAG_TYPES[type], id: tagId }))
        const authorPatches = patchCachedQueries(authorTags, draft => {
            const author = findAuthor(draft as AuthorUserData | AuthorPages, id)

            if (!author) {
                return
            }

            if (type === SubscriptionType.COMEDIAN) {
                author.comedianSubscriptions = marks
            }

            if (type === SubscriptionType.GROUP) {
                author.groupSubscriptions = marks
            }
        })(dispatch, getState)

        if (isActive) {
            return authorPatches
        }

        const listPatches = patchCachedQueries([{ type: 'Subscriptions', id: 'LIST' }], draft => {
            const subscriptions = draft as { type: SubscriptionType; entity: { id: number } }[]
            const index = subscriptions.findIndex(item => item.type === type && item.entity.id === id)

            if (index !== -1) {
                subscriptions.splice(index, 1)
            }
        })(dispatch, getState)

        return [...authorPatches, ...listPatches]
    }
}

// Section: Private helpers

const patchCachedQueries = (tags: readonly Tag[], recipe: (draft: unknown) => void): CacheThunk<PatchResult[]> => {
    return (dispatch, getState) => {
        const entries = api.util.selectInvalidatedBy(getState() as Parameters<typeof api.util.selectInvalidatedBy>[0], [
            ...tags,
        ])

        // The endpoints are injected into `api` elsewhere, so their names and shapes are not known to it here
        return entries.map(({ endpointName, originalArgs }) =>
            dispatch(api.util.updateQueryData(endpointName as never, originalArgs as never, recipe as never)),
        )
    }
}

// A cached query holds either the page of one author or the loaded pages of a list
const findAuthor = (data: AuthorUserData | AuthorPages, id: number): AuthorUserData | undefined => {
    const authors = 'pages' in data ? data.pages.flatMap(page => page.items) : [data]

    return authors.find(author => author.id === id)
}

// Content objects are found wherever a query nests them (lists, pages, comedians, groups, watchlists)
const visitContent = (node: unknown, contentId: number, recipe: (content: ContentUserData) => void): void => {
    if (Array.isArray(node)) {
        node.forEach(item => visitContent(item, contentId, recipe))
        return
    }

    if (typeof node !== 'object' || node === null) {
        return
    }

    if ('id' in node && node.id === contentId && 'contentImages' in node) {
        recipe(node as ContentUserData)
        return
    }

    Object.values(node).forEach(value => visitContent(value, contentId, recipe))
}
