import { createAction } from '@reduxjs/toolkit'

// Dispatched when a user signs in or out: the persisted state of the previous session must not carry over.
// redux-persist saves the reset state itself, so the device keeps its own settings such as the cookie consent.
export const resetSessionState = createAction('session/reset')
