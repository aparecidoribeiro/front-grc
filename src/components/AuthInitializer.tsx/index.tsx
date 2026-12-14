import { useEffect, type ReactNode } from 'react'
import { getMe, logout } from '@/services/authService'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
    login,
    setLoading,
} from '@/store/slices/authSlice'

interface AuthInitializerProps {
    children: ReactNode
}

export function AuthInitializer({ children }: AuthInitializerProps) {
    const dispatch = useAppDispatch()
    const isLoading = useAppSelector(
        (state) => state.auth.isLoading
    )

    useEffect(() => {
        async function checkAuth() {
            try {
                const user = await getMe()
                dispatch(login(user))
            } catch {
                await logout()
            } finally {
                dispatch(setLoading(false))
            }
        }

        checkAuth()
    }, [])

    if (isLoading) {
        return <div className='flex h-screen justify-center items-center'>Verificando autenticação...</div>
    }

    return <>{children}</>
}