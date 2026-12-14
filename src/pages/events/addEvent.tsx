import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    ArrowLeft,
    CalendarDays,
    Clock,
    MapPin,
    CalendarCheck,
    Plus,
    LoaderCircle
} from 'lucide-react'
import { toast } from 'react-toastify'
import axios from 'axios'
import { createEvents } from '@/services/event'
import useEvents from '@/utils/useEvents'

type EventType = 'meeting' | 'event'

interface EventCreate {
    title: string
    description: string
    type: EventType
    date: string
    start_time: string
    location: string
}

export default function CreateEvent() {
    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState<EventCreate>({
        title: '',
        description: '',
        type: 'meeting',
        date: '',
        start_time: '',
        location: ''
    })

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const { getDataEvents } = useEvents()

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setLoading(true)

        try {

            const response = await createEvents(formData)
            getDataEvents()
            toast.success(response.message)

        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        } finally {
            setLoading(false)
            navigate('/eventos')
        }
    }

    return (
        <div className="w-full space-y-6">

            <div>
                <button
                    type="button"
                    onClick={() => navigate('/eventos')}
                    className="mb-4 flex cursor-pointer items-center gap-2 text-sm text-gray-600 hover:text-green-700"
                >
                    <ArrowLeft size={17} />
                    Voltar para eventos
                </button>

                <h1 className="text-2xl font-semibold text-gray-900">
                    Novo evento
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Cadastre uma nova reunião ou evento da associação.
                </p>
            </div>

            {/* Formulário */}
            <form onSubmit={handleSubmit} className="space-y-6">

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

                    {/* Identificação do formulário */}
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                            <CalendarCheck size={22} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Dados do evento
                            </h2>
                            <p className="text-sm text-gray-500">
                                Informe as informações necessárias para o cadastro.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">

                        {/* Título */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Título
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Digite o título do evento"
                                required
                                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-green-600"
                            />
                        </div>

                        {/* Tipo */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Tipo de evento
                            </label>

                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-green-600"
                            >
                                <option value="meeting">Reunião</option>
                                <option value="event">Evento</option>
                            </select>
                        </div>

                        {/* Descrição */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Descrição
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Descreva os assuntos ou objetivos do evento"
                                rows={3}
                                required
                                className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-green-600"
                            />
                        </div>

                        {/* Data e horário */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <CalendarDays size={16} className="text-green-700" />
                                    Data
                                </label>

                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-green-600"
                                />
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                    <Clock size={16} className="text-green-700" />
                                    Horário
                                </label>

                                <input
                                    type="time"
                                    name="start_time"
                                    value={formData.start_time}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-green-600"
                                />
                            </div>
                        </div>

                        {/* Local */}
                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                                <MapPin size={16} className="text-green-700" />
                                Local
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Digite o local do evento"
                                required
                                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-green-600"
                            />
                        </div>

                    </div>
                </div>

                {/* Botões */}
                <div className="flex justify-end gap-3 pb-2">
                    <button
                        type="button"
                        onClick={() => navigate('/eventos')}
                        className="cursor-pointer rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="cursor-pointer flex rounded-lg gap-2 bg-green-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
                    >
                        {
                            loading ? (
                                <>
                                    <LoaderCircle className="animate-spin" size={18} />
                                    Cadastrando...
                                </>
                            ) : (
                                <>
                                    Cadastrar evento
                                </>
                            )
                        }
                    </button>
                </div>

            </form>
        </div>
    )
}
