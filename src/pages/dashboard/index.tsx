import { useAppSelector } from '@/store/hooks'
import useDashboard from '@/utils/useDashboard'
import {
    Users,
    Package,
    ClipboardList,
    CalendarDays,
} from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Dashboard() {

    const [loading, setLoading] = useState(true)

    const dashboard = useAppSelector((state) => state.dashboard.data)

    const { getDataDashboard } = useDashboard()

    useEffect(() => {

        if (dashboard.families_len == null) {
            getDataDashboard()
            setLoading(false)
        } else {
            setLoading(false)
        }

    }, [])

    return (
        <div className="space-y-8">

            {/* Título */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Dashboard
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Bem-vindo ao sistema de gestão da associação.
                </p>
            </div>

            {/* Indicadores */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {/* Famílias */}
                <div className="rounded-xl border bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Famílias cadastradas</p>
                        <Users className="text-green-600" size={22} />
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-gray-800">
                        {loading ? "--" : dashboard.families_len}
                    </h2>
                </div>

                {/* Inventário */}
                <div className="rounded-xl border bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Itens no inventário</p>
                        <Package className="text-green-600" size={22} />
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-gray-800">
                        {loading ? "--" : dashboard.inventory_len}
                    </h2>
                </div>

                {/* Requisições */}
                <div className="rounded-xl border bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Requisições pendentes</p>
                        <ClipboardList className="text-green-600" size={22} />
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-gray-800">
                        {loading ? "--" : dashboard.requests_len}
                    </h2>
                </div>

                {/* Eventos */}
                <div className="rounded-xl border bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Próximos eventos</p>
                        <CalendarDays className="text-green-600" size={22} />
                    </div>

                    <h2 className="mt-4 text-3xl font-bold text-gray-800">
                        {loading ? "--" : dashboard.events_len}
                    </h2>
                </div>

            </div>
        </div>
    )
}