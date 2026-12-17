'use client'

import { ReactNode } from 'react'
import { Provider } from 'react-redux'

import { store } from '@/utils/redux/store'

type ReduxProviderProps = {
    children: ReactNode
}

// No PersistGate: it rendered nothing on the server, so pages had no content in the HTML.
// Components that read persisted state wait for it with `useIsRehydrated`
export const ReduxProvider = ({ children }: ReduxProviderProps) => {
    return <Provider store={store}>{children}</Provider>
}
