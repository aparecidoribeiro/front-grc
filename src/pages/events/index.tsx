
import { useEffect, useMemo, useState } from 'react'
import {
    CalendarDays,
    Clock,
    MapPin,
    Plus,
    Search,
    Pencil,
    Trash2,
    Users,
    CalendarCheck,
    CalendarClock
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import DeleteEventDialog from '@/components/ui/deleteEventDialog'
import { toast } from 'react-toastify'
import { useAppSelector } from '@/store/hooks'
import useEvents from '@/utils/useEvents'
import { deleteEvents } from '@/services/event'
import axios from 'axios'

type EventType = 'meeting' | 'event'
type PeriodFilter = 'upcoming' | 'all' | 'past'

interface Event {
    _id: string
    title: string
    description: string
    type: EventType
    date: string
    start_time: string
    location: string
}


export default function Events() {
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
    const [isDeleting, setIsDeleting] = useState(false)
    const [search, setSearch] = useState('')
    const [typeFilter, setTypeFilter] = useState('all')
    const [periodFilter, setPeriodFilter] =
        useState<PeriodFilter>('upcoming')
    const [loading, setLoading] = useState(true)

    const today = new Date().toLocaleDateString('en-CA')
    const navigate = useNavigate()

    const events = useAppSelector((state) => state.events.events)
    const isAdmin = useAppSelector((state) => state.auth.user?.role) == 'admin'

    const filteredEvents = useMemo(() => {
        return events
            .filter((event) => {
                const matchesSearch =
                    event.title.toLowerCase().includes(search.toLowerCase())

                const matchesType =
                    typeFilter === 'all' || event.type === typeFilter

                const matchesPeriod =
                    periodFilter === 'all' ||
                    (periodFilter === 'upcoming' && event.date >= today) ||
                    (periodFilter === 'past' && event.date < today)

                return matchesSearch && matchesType && matchesPeriod
            })
            .sort((a, b) => {
                if (periodFilter === 'past') {
                    return b.date.localeCompare(a.date)
                }

                return a.date.localeCompare(b.date)
            })
    }, [events, search, typeFilter, periodFilter, today])

    const formatDate = (date: string) => {
        return new Date(`${date}T12:00:00`).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    }

    const upcomingCount = events.filter(
        (event) => event.date >= today
    ).length

    const meetingCount = events.filter(
        (event) => event.type === 'meeting'
    ).length

    const eventCount = events.filter(
        (event) => event.type === 'event'
    ).length


    const handleOpenDelete = (event: Event) => {
        setSelectedEvent(event)
    }

    const handleCloseDelete = () => {
        if (isDeleting) return

        setSelectedEvent(null)
    }

    async function handleDeleteEvent() {
        if (!selectedEvent) return

        try {
            const response = await deleteEvents(selectedEvent._id)
            getDataEvents()
            toast.success(response.message)

        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        }
        setSelectedEvent(null)
    }

    const { getDataEvents } = useEvents()

    useEffect(() => {

        if (events.length <= 0) {
            setLoading(true)
            getDataEvents()
            setLoading(false)
        } else {
            setLoading(false)
        }

    }, [])


    return (
        <div className="space-y-6">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Eventos
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Acompanhe as reuniões e eventos da associação.
                    </p>
                </div>

                {
                    isAdmin && (
                        <button
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
                            onClick={() => navigate('/eventos/novo')}
                        >
                            <Plus size={18} />
                            Novo evento
                        </button>
                    )
                }
            </div>

            {/* Indicadores */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4">
                    <div className="rounded-lg bg-green-50 p-3">
                        <CalendarClock className="text-green-700" size={22} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">
                            Próximos eventos
                        </p>
                        <p className="text-2xl font-semibold text-gray-900">
                            {loading ? "--" : upcomingCount}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4">
                    <div className="rounded-lg bg-blue-50 p-3">
                        <Users className="text-blue-700" size={22} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">
                            Reuniões
                        </p>
                        <p className="text-2xl font-semibold text-gray-900">
                            {loading ? "--" : meetingCount}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4">
                    <div className="rounded-lg bg-orange-50 p-3">
                        <CalendarCheck className="text-orange-600" size={22} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">
                            Outros eventos
                        </p>
                        <p className="text-2xl font-semibold text-gray-900">
                            {loading ? "--" : eventCount}
                        </p>
                    </div>
                </div>
            </div>

            {/* Filtros */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="flex flex-col gap-4">

                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="text"
                            placeholder="Pesquisar evento pelo título..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-gray-600">
                                PERÍODO
                            </label>
                            <select
                                value={periodFilter}
                                onChange={(e) =>
                                    setPeriodFilter(e.target.value as PeriodFilter)
                                }
                                className="w-full cursor-pointer rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600"
                            >
                                <option value="upcoming">Próximos eventos</option>
                                <option value="all">Todos os eventos</option>
                                <option value="past">Eventos anteriores</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-gray-600">
                                TIPO
                            </label>
                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="w-full cursor-pointer rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600"
                            >
                                <option value="all">Todos os tipos</option>
                                <option value="meeting">Reuniões</option>
                                <option value="event">Eventos</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Listagem */}
            <div className="space-y-4">

                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="font-semibold text-gray-900">
                            {periodFilter === 'upcoming'
                                ? 'Próximos compromissos'
                                : periodFilter === 'past'
                                    ? 'Eventos anteriores'
                                    : 'Todos os eventos'}
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            {filteredEvents.length} resultado(s) encontrado(s)
                        </p>
                    </div>
                </div>

                {filteredEvents.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                        {filteredEvents.map((event) => (
                            <div
                                key={event._id}
                                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-gray-300 hover:shadow-md"
                            >
                                {/* Título e ações */}
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${event.type === 'meeting'
                                            ? 'bg-blue-50 text-blue-700'
                                            : 'bg-green-50 text-green-700'
                                            }`}>
                                            {event.type === 'meeting'
                                                ? 'Reunião'
                                                : 'Evento'}
                                        </span>

                                        <h3 className="mt-3 text-lg font-semibold text-gray-900">
                                            {event.title}
                                        </h3>

                                        <p className="mt-1 text-sm leading-relaxed text-gray-500">
                                            {event.description}
                                        </p>
                                    </div>

                                    {
                                        isAdmin && (
                                            <div className="flex shrink-0 gap-1">
                                                <button
                                                    type="button"
                                                    title="Editar evento"
                                                    onClick={() => navigate(`/eventos/${event._id}/editar`)}
                                                    className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-green-50 hover:text-green-700"
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                <button
                                                    type="button"
                                                    title="Excluir evento"
                                                    onClick={() => handleOpenDelete(event)}
                                                    className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        )
                                    }
                                </div>

                                {/* Informações */}
                                <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-4 text-sm text-gray-600 sm:flex-row sm:flex-wrap">
                                    <div className="flex items-center gap-2">
                                        <CalendarDays
                                            size={16}
                                            className="shrink-0 text-green-700"
                                        />
                                        <span>{formatDate(event.date)}</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Clock
                                            size={16}
                                            className="shrink-0 text-green-700"
                                        />
                                        <span>{event.start_time}</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <MapPin
                                            size={16}
                                            className="shrink-0 text-green-700"
                                        />
                                        <span>{event.location}</span>
                                    </div>
                                </div>

                                {/* Presença */}
                                {/* {event.type === 'meeting' && (
                                    isAdmin && (
                                        <div className="mt-4 border-t border-gray-100 pt-4">
                                            <button
                                                type="button"
                                                onClick={() => navigate(`/eventos/${event._id}/presenca`)}
                                                className="flex cursor-pointer items-center gap-2 text-sm font-medium text-green-700 transition hover:text-green-800"
                                            >
                                                <Users size={17} />
                                                Lista de presença
                                            </button>
                                        </div>
                                    )
                                )} */}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-4 py-16 text-center">
                        <CalendarDays size={42} className="text-gray-300" />

                        <h3 className="mt-4 font-semibold text-gray-800">
                            Nenhum evento encontrado
                        </h3>

                        <p className="mt-1 max-w-sm text-sm text-gray-500">
                            Não encontramos eventos com os filtros selecionados.
                            Experimente alterar sua pesquisa ou os filtros.
                        </p>
                    </div>
                )}
            </div>
            <DeleteEventDialog
                event={selectedEvent}
                isDeleting={isDeleting}
                onClose={handleCloseDelete}
                onConfirm={handleDeleteEvent}
            />
        </div>

    )
}
