import JsonWebToken from 'jsonwebtoken'
import type { JwtHeader, JwtPayload, SigningKeyCallback } from 'jsonwebtoken'
import jwksClient from 'jwks-rsa'

import { cookies } from 'next/headers'

type SSRSession = {
    accessTokenPayload: JwtPayload | undefined
    hasToken: boolean
}

const client = jwksClient({
    jwksUri: `${process.env.SUPERTOKENS_CONNECTION_URI}/.well-known/jwks.json`,
})

export const getSSRSessionHelper = async (): Promise<SSRSession> => {
    const accessToken = await getAccessToken()

    if (!accessToken) {
        return { accessTokenPayload: undefined, hasToken: false }
    }

    try {
        const accessTokenPayload = await verifyToken(accessToken)
        return { accessTokenPayload, hasToken: true }
    } catch {
        // An expired or invalid token: the client refreshes the session
        return { accessTokenPayload: undefined, hasToken: true }
    }
}

const getAccessToken = async (): Promise<string | undefined> => {
    const cookieStore = await cookies()
    return cookieStore.get('sAccessToken')?.value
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
