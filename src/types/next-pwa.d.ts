// next-pwa ships no types; @types/next-pwa pulled in a whole copy of next@13
declare module 'next-pwa' {
    import type { NextConfig } from 'next'

    type PWAConfig = {
        dest: string
        register?: boolean
        skipWaiting?: boolean
        disable?: boolean
    }

    const withPWA: (config: PWAConfig) => (nextConfig: NextConfig) => NextConfig

    export default withPWA
}
