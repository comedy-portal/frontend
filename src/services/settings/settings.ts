import { apiFetch } from '@/services/api-fetch'
import { SettingsEntity } from '@/utils/types/settings'

const SETTINGS_REVALIDATE_SECONDS = 300

export const getSettings = (): Promise<SettingsEntity> => {
    return apiFetch<SettingsEntity>('/settings', { revalidate: SETTINGS_REVALIDATE_SECONDS })
}
