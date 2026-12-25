// Environment: only the values that differ between environments come from `.env` (see `validate-env.ts`)

export const WEBSITE_DOMAIN = process.env.NEXT_PUBLIC_WEBSITE_DOMAIN as string
export const API_DOMAIN = process.env.NEXT_PUBLIC_API_DOMAIN as string
export const API_BASE_PATH = '/api/v1'
export const API_URL = `${API_DOMAIN}${API_BASE_PATH}`
// The Next.js route handlers of this app, same origin
export const INTERNAL_API_URL = '/api'
export const ASSETS_BASE_URL = 'https://assets.comedyportal.me'
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
// Development only, the answer of /api/edge-geo
export const TEST_USER_COUNTRY = process.env.NEXT_PUBLIC_TEST_USER_COUNTRY

// Site
export const SITE_NAME = 'Камеди Портал'
// prettier-ignore
export const SITE_DESCRIPTION = 'Лучшие стендапы и популярные шоу с оценками, рецензиями и Вашей персональной историей просмотров.'
export const SITE_LOCALE = 'ru_RU'
export const DEFAULT_OG_IMAGE = '/images/og-default.jpg'
export const TELEGRAM_CHANNEL_URL = 'https://t.me/comedyportal'
export const THREADS_URL = 'https://www.threads.com/@comedyportal.me'

// Filters

export const MIN_CONTENT_YEAR = 2010
// The rating scale of the data model; the backend validates the same scale (`validation.rating`, `validation.review.mark` in the settings)
export const MIN_RATING = 0
export const MAX_RATING = 10

// Landing

// Items in every feed of the landing
export const LANDING_FEED_SIZE = 10
