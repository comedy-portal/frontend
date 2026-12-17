import { apiFetch } from '@/services/api-fetch'

export type Settings = {
    currentYear: number
    currentYearTopSpecialsMinReviewsCount: number
    topContentMinReviewsCount: number
}

const SETTINGS_REVALIDATE_SECONDS = 300

export const getSettings = (): Promise<Settings> => {
    return apiFetch<Settings>('/settings', { revalidate: SETTINGS_REVALIDATE_SECONDS })
}
