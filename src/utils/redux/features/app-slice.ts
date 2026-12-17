import { createSlice } from '@reduxjs/toolkit'

import { RootState } from '@/utils/redux/store'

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
})

export const getTripadvancerBannerClosed = (state: RootState) => state.app.tripadvancerBannerClosed

export const { setTripadvancerBannerClosed } = appSlice.actions

export const appReducer = appSlice.reducer
