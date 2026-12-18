import { createSlice } from '@reduxjs/toolkit'

import { RootState } from '@/utils/redux/store'

import { resetSessionState } from './session-actions'

type UserState = {
    lastEventId: number | null
    isCookieAccepted: boolean
}

const initialState: UserState = {
    lastEventId: null,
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
    },
    extraReducers: builder => {
        builder.addCase(resetSessionState, state => {
            state.lastEventId = null
        })
    },
})

export const getLastEventId = (state: RootState) => state.user.lastEventId
export const getIsCookieAccepted = (state: RootState) => state.user.isCookieAccepted

export const { setLastEventId, setCookieAccepted } = userSlice.actions

export const userReducer = userSlice.reducer
