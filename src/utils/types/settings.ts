type LengthLimits = {
    minLength: number
    maxLength: number
}

type RangeLimits = {
    min: number
    max: number
}

// Public settings of the backend (`GET /settings`); limits shared by the forms and the API come only from here
export type SettingsEntity = {
    name: string
    supportEmail: string
    currentYear: number
    validation: {
        username: LengthLimits
        name: { maxLength: number }
        about: { maxLength: number }
        socialUsername: { maxLength: number }
        // A mark up to `text.requiredMaxMark` (the red zone) needs a text
        review: { mark: RangeLimits; text: LengthLimits & { requiredMaxMark: number } }
        complaint: { text: LengthLimits }
        rating: RangeLimits
        searchQuery: LengthLimits
    }
    topSpecials: {
        // Newest first, the first year is the current top
        years: number[]
        // The top the home page and the header lead to: the finished one for the first weeks of a year, while its
        // winners are on the home page, then the current one
        featuredYear: number
    }
    switchers: {
        new_reviews: boolean
    }
}
