import { PayloadAction, createSlice } from '@reduxjs/toolkit'

import { parseRecentSearches, prependRecentSearch } from '@/utils/helpers/recent-searches'
import { RootState } from '@/utils/redux/store'

import { resetSessionState } from './session-actions'

type UserState = {
    lastEventId: number | null
    // Kept only in this browser, newest first
    recentSearches: string[]
    isCookieAccepted: boolean
}

const initialState: UserState = {
    lastEventId: null,
    recentSearches: [],
    isCookieAccepted: false,
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setLastEventId: (state, action) => {
            state.lastEventId = action.payload
        },
        setCookieAccepted: state => {
            state.isCookieAccepted = true
        },
        addRecentSearch: (state, action: PayloadAction<string>) => {
            state.recentSearches = prependRecentSearch(parseRecentSearches(state.recentSearches), action.payload)
        },
        removeRecentSearch: (state, action: PayloadAction<string>) => {
            state.recentSearches = parseRecentSearches(state.recentSearches).filter(search => search !== action.payload)
        },
        clearRecentSearches: state => {
            state.recentSearches = []
        },
    },
    extraReducers: builder => {
        builder.addCase(resetSessionState, state => {
            state.lastEventId = null
            state.recentSearches = []
        })
    },
})

export const getLastEventId = (state: RootState) => state.user.lastEventId
export const getRecentSearches = (state: RootState) => parseRecentSearches(state.user.recentSearches)
export const getIsCookieAccepted = (state: RootState) => state.user.isCookieAccepted

export const { setLastEventId, setCookieAccepted, addRecentSearch, removeRecentSearch, clearRecentSearches } =
    userSlice.actions

export const userReducer = userSlice.reducer
