import { useDispatch, useSelector } from 'react-redux'

import { AppDispatch, RootState } from '@/utils/redux/store'

// Typed versions of `useDispatch` and `useSelector`, used everywhere instead of the plain ones
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
