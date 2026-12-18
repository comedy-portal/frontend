import * as yup from 'yup'

// An origin without a trailing slash: paths are appended to it. `yup.url()` rejects `localhost`
const ORIGIN_REGEX = /^https?:\/\/[^\s/]+$/
const ORIGIN_MESSAGE = '${path} must be an origin without a trailing slash, for example "http://localhost:3000"'
const COORDINATE_REGEX = /^-?\d+(\.\d+)?$/
const COORDINATE_MESSAGE = '${path} must be a number, for example "55.75"'

// An empty value means "not set". Declared before the schema, which calls it while the module loads
const optional = (regex: RegExp, message: string) => {
    return yup.string().matches(regex, { message, excludeEmptyString: true })
}

// Only what differs between environments lives in `.env`; the other settings are in `utils/constants.ts`
const envSchema = yup.object({
    NEXT_PUBLIC_WEBSITE_DOMAIN: yup.string().required().matches(ORIGIN_REGEX, ORIGIN_MESSAGE),
    NEXT_PUBLIC_API_DOMAIN: yup.string().required().matches(ORIGIN_REGEX, ORIGIN_MESSAGE),
    SUPERTOKENS_CONNECTION_URI: yup.string().required().matches(ORIGIN_REGEX, ORIGIN_MESSAGE),
    NEXT_PUBLIC_GA_MEASUREMENT_ID: optional(/^G-[A-Z0-9]+$/, '${path} must look like "G-XXXXXXXXXX"'),
    NEXT_PUBLIC_TEST_USER_COUNTRY: optional(/^[A-Z]{2}$/, '${path} must be a country code, for example "RU"'),
    NEXT_PUBLIC_TEST_USER_LAT: optional(COORDINATE_REGEX, COORDINATE_MESSAGE),
    NEXT_PUBLIC_TEST_USER_LNG: optional(COORDINATE_REGEX, COORDINATE_MESSAGE),
})

export const validateEnv = () => {
    const bold = '\x1b[1m'
    const red = '\x1b[31m'
    const green = '\x1b[32m'
    const reset = '\x1b[0m'

    try {
        envSchema.validateSync(process.env, { abortEarly: false })
        console.log(` ${bold}${green}✓${reset} Environment variables validation passed`)
    } catch (error) {
        console.error(` ${bold}${red}✗${reset} Environment variables validation failed:`)

        if (error instanceof yup.ValidationError) {
            error.errors.forEach(message => {
                console.error(`   - ${message}`)
            })
        }

        console.log('   Please update the environment variables (see .env.example) and relaunch the application.')
    }
}
