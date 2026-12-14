import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Search, Users, X } from 'lucide-react'
import { useAppSelector } from '@/store/hooks'

interface FamilyAttendance {
    family_id: string
    family_name: string
    responsible_name: string
    present: boolean
}

const mockAttendance: FamilyAttendance[] = [
    {
        family_id: '1',
        family_name: 'Família Ribeiro',
        responsible_name: 'João Ribeiro',
        present: false,
    },
    {
        family_id: '2',
        family_name: 'Família Santos',
        responsible_name: 'Maria Santos',
        present: true,
    },
    {
        family_id: '3',
        family_name: 'Família Oliveira',
        responsible_name: 'Pedro Oliveira',
        present: false,
    },
    {
        family_id: '4',
        family_name: 'Família Alves',
        responsible_name: 'Ana Alves',
        present: true,
    },
]

export default function ListAttendance() {
    const navigate = useNavigate()
    const { id } = useParams()

    const attendance = useAppSelector((state) => state.events.attendance)

    const [families, setFamilies] =
        useState<FamilyAttendance[]>(mockAttendance)
    const [search, setSearch] = useState('')
    const [attendanceFilter, setAttendanceFilter] = useState<
        'all' | 'present' | 'absent'
    >('all')

    const filteredFamilies = useMemo(() => {
        return families.filter((family) => {
            const matchesSearch =
                family.family_name.toLowerCase().includes(search.toLowerCase()) ||
                family.responsible_name.toLowerCase().includes(search.toLowerCase())

            const matchesAttendance =
                attendanceFilter === 'all' ||
                (attendanceFilter === 'present' && family.present) ||
                (attendanceFilter === 'absent' && !family.present)

            return matchesSearch && matchesAttendance
        })
    }, [families, search, attendanceFilter])

    const presentCount = families.filter((family) => family.present).length
    const absentCount = families.length - presentCount

    const handleToggleAttendance = (familyId: string) => {
        setFamilies((prev) =>
            prev.map((family) =>
                family.family_id === familyId
                    ? { ...family, present: !family.present }
                    : family
            )
        )
    }

    const handleMarkAllPresent = () => {
        setFamilies((prev) =>
            prev.map((family) => ({ ...family, present: true }))
        )
    }


    useEffect(() => {


    }, [])

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <button
                        type="button"
                        onClick={() => navigate('/eventos')}
                        className="mb-3 flex cursor-pointer items-center gap-2 text-sm text-gray-500 hover:text-gray-800"
                    >
                        <ArrowLeft size={16} />
                        Voltar para eventos
                    </button>

                    <h1 className="text-2xl font-semibold text-gray-900">
                        Lista de presença
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Registre a presença das famílias no evento.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleMarkAllPresent}
                    className="cursor-pointer rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
                >
                    Marcar todos como presentes
                </button>
            </div>

            {/* Resumo */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total de famílias</p>
                        <Users size={18} className="text-gray-400" />
                    </div>
                    <p className="mt-2 text-2xl font-semibold text-gray-900">
                        {families.length}
                    </p>
                </div>

                <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                    <p className="text-sm text-green-700">Presentes</p>
                    <p className="mt-2 text-2xl font-semibold text-green-800">
                        {presentCount}
                    </p>
                </div>

                <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                    <p className="text-sm text-red-700">Ausentes</p>
                    <p className="mt-2 text-2xl font-semibold text-red-800">
                        {absentCount}
                    </p>
                </div>
            </div>

            {/* Evento */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Evento
                </p>
                <h2 className="mt-1 font-semibold text-gray-900">
                    Reunião mensal da associação
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    20/11/2026 · 14:00 · Sede da associação
                </p>
            </div>

            {/* Filtros */}
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        type="text"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Buscar família ou responsável..."
                        className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                </div>

                <select
                    value={attendanceFilter}
                    onChange={(event) =>
                        setAttendanceFilter(
                            event.target.value as 'all' | 'present' | 'absent'
                        )
                    }
                    className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600"
                >
                    <option value="all">Todas as famílias</option>
                    <option value="present">Presentes</option>
                    <option value="absent">Ausentes</option>
                </select>
            </div>

            {/* Lista */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 px-5 py-4">
                    <h2 className="font-semibold text-gray-900">
                        Famílias ({filteredFamilies.length})
                    </h2>
                </div>

                {filteredFamilies.length === 0 ? (
                    <div className="px-5 py-12 text-center text-sm text-gray-500">
                        Nenhuma família encontrada.
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {filteredFamilies.map((family) => (
                            <div
                                key={family.family_id}
                                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div>
                                    <p className="font-medium text-gray-900">
                                        {family.family_name}
                                    </p>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Responsável: {family.responsible_name}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleToggleAttendance(family.family_id)
                                    }
                                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${family.present
                                        ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {family.present ? (
                                        <>
                                            <Check size={16} />
                                            Presente
                                        </>
                                    ) : (
                                        <>
                                            <X size={16} />
                                            Ausente
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={() => navigate('/eventos')}
                    className="cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                    Concluir
                </button>
            </div>
        </div>
    )
}