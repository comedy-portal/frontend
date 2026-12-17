import { apiFetch } from '../api-fetch'

export type Settings = {
    currentYear: number
    currentYearTopSpecialsMinReviewsCount: number
    topContentMinReviewsCount: number
}

// The footer reads the settings on every page, and they change rarely
const SETTINGS_REVALIDATE_SECONDS = 300

export const getSettings = (): Promise<Settings> => {
    return apiFetch<Settings>('/settings', { revalidate: SETTINGS_REVALIDATE_SECONDS })
}
