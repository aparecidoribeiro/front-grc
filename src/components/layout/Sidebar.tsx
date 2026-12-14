import { NavLink } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks'
import {
    LayoutDashboard,
    Users,
    Package,
    ClipboardList,
    CalendarDays,
    Wallet,
} from 'lucide-react'

const menuItems = [
    {
        title: 'Dashboard',
        path: '/',
        icon: LayoutDashboard,
        roles: ['admin'],
    },
    {
        title: 'Famílias',
        path: '/familias',
        icon: Users,
        roles: ['admin'],
    },
    {
        title: 'Minha Família',
        path: '/minha-familia',
        icon: Users,
        roles: ['user'],
    },
    {
        title: 'Inventário',
        path: '/inventario',
        icon: Package,
        roles: ['admin', 'user'],
    },
    {
        title: 'Requisições',
        path: '/requisicoes',
        icon: ClipboardList,
        roles: ['admin', 'user'],
    },
    {
        title: 'Eventos',
        path: '/eventos',
        icon: CalendarDays,
        roles: ['admin', 'user'],
    },
    // {
    //     title: 'Caixa',
    //     path: '/caixa',
    //     icon: Wallet,
    //     roles: ['admin', 'user'],
    // },
]

export function Sidebar() {
    const user = useAppSelector((state) => state.auth.user)

    const filteredMenu = menuItems.filter((item) =>
        user && item.roles.includes(user.role)
    )


    return (
        <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col border-r bg-white p-4">
            <div className="mb-8 px-3 py-4">
                <h1 className="text-xl font-bold text-green-700">
                    Associação
                </h1>
                <p className="text-sm text-gray-500">
                    Sistema de Gestão
                </p>
            </div>
            <nav className="flex flex-1 flex-col gap-2">
                {filteredMenu.map((item) => {
                    const Icon = item.icon

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                                    ? 'bg-green-100 text-green-700'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`
                            }
                        >
                            <Icon size={20} />
                            {item.title}
                        </NavLink>
                    )
                })}
            </nav>
        </aside>
    )
}