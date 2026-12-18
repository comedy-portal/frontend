// Environment: only the values that differ between environments come from `.env` (see `validate-env.ts`)

export const WEBSITE_DOMAIN = process.env.NEXT_PUBLIC_WEBSITE_DOMAIN as string
export const API_DOMAIN = process.env.NEXT_PUBLIC_API_DOMAIN as string
export const API_BASE_PATH = '/api/v1'
export const API_URL = `${API_DOMAIN}${API_BASE_PATH}`
// The Next.js route handlers of this app, same origin
export const INTERNAL_API_URL = '/api'
export const ASSETS_BASE_URL = 'https://assets.comedyportal.me'
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
// The app name SuperTokens shows in its emails
export const AUTH_APP_NAME = 'ComedyPortal'

// Site
export const SITE_NAME = 'Камеди Портал'
// prettier-ignore
export const SITE_DESCRIPTION = 'Лучшие стендапы и популярные шоу с оценками, рецензиями и Вашей персональной историей просмотров.'
export const SITE_LOCALE = 'ru_RU'
// Tailwind gray-950: the browser bar and the PWA splash screen match the header
export const THEME_COLOR = '#030712'
export const DEFAULT_OG_IMAGE = '/images/og-default.jpg'
export const CONTACT_EMAIL = 'comedyportal.team@gmail.com'
export const TELEGRAM_CHANNEL_URL = 'https://t.me/comedyportal'

// Top specials

export const TOP_SPECIAL_YEARS = [2026, 2025] as const
export const CURRENT_TOP_SPECIAL_YEAR = TOP_SPECIAL_YEARS[0]

// Filters

export const MIN_CONTENT_YEAR = 2010
export const MIN_RATING = 0
export const MAX_RATING = 10
