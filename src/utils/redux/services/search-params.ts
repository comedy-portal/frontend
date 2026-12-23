type SearchParamValue = string | number | boolean | string[] | undefined

// `params` of fetchBaseQuery joins an array with commas, while the API expects a repeated parameter
export const buildSearchParams = (params: Record<string, SearchParamValue>): string => {
    const searchParams = new URLSearchParams()

    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined) {
            return
        }

        const values = Array.isArray(value) ? value : [value]
        values.forEach(item => searchParams.append(key, String(item)))
    })

    return searchParams.toString()
}
