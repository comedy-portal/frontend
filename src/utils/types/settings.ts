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
    }
    switchers: {
        new_reviews: boolean
    }
}
