import { ReactNode, createContext, useContext } from 'react'

import { SettingsEntity } from '@/utils/types/settings'

const SettingsContext = createContext<SettingsEntity | null>(null)

// The backend settings for client components; server components call `getSettings()`
export const useSettings = (): SettingsEntity => {
    const context = useContext(SettingsContext)

    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider')
    }

    return context
}

type SettingsProviderProps = {
    children: ReactNode
    settings: SettingsEntity
}

export const SettingsProvider = ({ children, settings }: SettingsProviderProps) => {
    return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>
}
