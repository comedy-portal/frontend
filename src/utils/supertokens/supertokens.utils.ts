import JsonWebToken from 'jsonwebtoken'
import type { JwtHeader, JwtPayload, SigningKeyCallback } from 'jsonwebtoken'
import jwksClient from 'jwks-rsa'

import { cookies } from 'next/headers'

type SSRSession = {
    userId: number | null
    hasToken: boolean
    isVerified: boolean
}

const client = jwksClient({
    jwksUri: `${process.env.SUPERTOKENS_CONNECTION_URI}/.well-known/jwks.json`,
})

export const getSSRSessionHelper = async (): Promise<SSRSession> => {
    const accessToken = await getAccessToken()

    if (!accessToken) {
        return { userId: null, hasToken: false, isVerified: false }
    }

    try {
        const accessTokenPayload = await verifyToken(accessToken)
        return { userId: getUserId(accessTokenPayload), hasToken: true, isVerified: true }
    } catch {
        // The id is not trusted here: it only picks the controls of a public page, and the API checks the token itself.
        // The signature cannot be required, as SuperTokens removes the keys of old tokens.
        return { userId: getUserId(JsonWebToken.decode(accessToken)), hasToken: true, isVerified: false }
    }
}

const getAccessToken = async (): Promise<string | undefined> => {
    const cookieStore = await cookies()
    return cookieStore.get('sAccessToken')?.value
}

// The backend adds the internal user id to the payload
const getUserId = (payload: JwtPayload | string | null): number | null => {
    const userId: unknown = typeof payload === 'object' ? payload?.userId : null

    return typeof userId === 'number' ? userId : null
}

const getPublicKey = (header: JwtHeader, callback: SigningKeyCallback) => {
    client.getSigningKey(header.kid, (error, key) => {
        if (error) {
            callback(error)
            return
        }

        callback(null, key?.getPublicKey())
    })
}

const verifyToken = (token: string): Promise<JwtPayload> => {
    return new Promise((resolve, reject) => {
        JsonWebToken.verify(token, getPublicKey, {}, (error, decoded) => {
            if (error) {
                reject(error)
                return
            }

            resolve(decoded as JwtPayload)
        })
    })
}
