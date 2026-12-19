import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { PersistConfig, persistReducer, persistStore } from 'redux-persist'
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2'
import createWebStorage from 'redux-persist/lib/storage/createWebStorage'

import { appReducer } from '@/utils/redux/features/app-slice'
import { userReducer } from '@/utils/redux/features/user-slice'
import { api } from '@/utils/redux/services/api'

import { internalAPI } from './services/internal/internal.api'

const createNoopStorage = () => {
    return {
        getItem: () => Promise.resolve(null),
        setItem: (value: string) => Promise.resolve(value),
        removeItem: () => Promise.resolve(),
    }
}

const storage = typeof window === 'undefined' ? createNoopStorage() : createWebStorage('local')

const reducers = combineReducers({
    app: appReducer,
    user: userReducer,
    [api.reducerPath]: api.reducer,
    [internalAPI.reducerPath]: internalAPI.reducer,
})

// Merges each slice with its initial state, so a field added later gets its default on devices with older saved state
const persistConfig: PersistConfig<ReturnType<typeof reducers>> = {
    key: 'comedyportal:store:v1.0.0',
    storage,
    whitelist: ['app', 'user'],
    stateReconciler: autoMergeLevel2,
}

const persistedReducer = persistReducer(persistConfig, reducers)

export const store = configureStore({
    reducer: persistedReducer,
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({ serializableCheck: false }).concat([api.middleware, internalAPI.middleware]),
    devTools: process.env.NODE_ENV !== 'production',
})

// Loads the saved state and keeps saving it
persistStore(store)

// Enables `refetchOnFocus` and `refetchOnReconnect` of the queries that ask for them
setupListeners(store.dispatch)

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
