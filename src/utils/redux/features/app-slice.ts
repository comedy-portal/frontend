import { createSlice } from '@reduxjs/toolkit'

import { RootState } from '@/utils/redux/store'

import { resetSessionState } from './session-actions'

type AppState = {
    tripadvancerBannerClosed?: boolean
}

const initialState: AppState = {
    tripadvancerBannerClosed: false,
}

const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setTripadvancerBannerClosed: (state, action: { payload: boolean }) => {
            state.tripadvancerBannerClosed = action.payload
        },
    },
    extraReducers: builder => {
        builder.addCase(resetSessionState, () => initialState)
    },
})

export const getTripadvancerBannerClosed = (state: RootState) => state.app.tripadvancerBannerClosed

export const { setTripadvancerBannerClosed } = appSlice.actions

export const appReducer = appSlice.reducer
