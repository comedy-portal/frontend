import { geolocation } from '@vercel/functions'

import { TEST_USER_COUNTRY } from '@/utils/constants'

// Vercel knows the visitor's country only in production, elsewhere it comes from `.env`
export function GET(request: Request) {
    const countryCode = process.env.NODE_ENV === 'production' ? geolocation(request).country : TEST_USER_COUNTRY

    return Response.json({ countryCode })
}
