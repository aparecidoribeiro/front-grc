import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { LogoutDialog } from "@/components/ui/logoutDialog";
import { useState } from 'react'
import { logout as logoutService } from '@/services/authService';
import { logout } from '@/store/slices/authSlice';


export function Header() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const user = useAppSelector((state) => state.auth.user)
    const [showLogoutDialog, setShowLogoutDialog] = useState(false);

    async function handleLogout() {
        try {

            const response = await logoutService()

            dispatch(logout())

        } catch (error) {
            console.error('Erro ao realizar logout:', error)
        }
    }

    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-8">
            <h2 className="font-semibold text-gray-700">
                Painel de Gestão
            </h2>

            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="text-sm font-medium text-gray-800">
                        {user?.name}
                    </p>

                    <p className="text-xs text-gray-500">
                        {user?.role === 'admin' ? 'Administrador' : 'Usuário'}
                    </p>
                </div>

                <button
                    onClick={() => setShowLogoutDialog(true)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-red-50 cursor-pointer hover:text-red-600"
                >
                    <LogOut size={18} />
                    Sair
                </button>
            </div>
            <LogoutDialog
                isOpen={showLogoutDialog}
                onClose={() => setShowLogoutDialog(false)}
                onConfirm={handleLogout}
            />
        </header>
    )
}