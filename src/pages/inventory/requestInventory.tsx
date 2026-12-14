
import { useEffect, useState } from 'react'
import { ArrowLeft, ClipboardList, LoaderCircle, Package, Send } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks'
import { createRequest } from '@/services/request'
import useInventory from '@/utils/useInventory'
import { toast } from 'react-toastify'
import axios from 'axios'

export function RequestInventory() {
    const navigate = useNavigate()
    const { id } = useParams()

    const itemData = useAppSelector((state) => state.inventory.inventory
        .find((item) => item._id == id)
    )

    const [loading, setLoading] = useState(false)
    const [item, setItem] = useState({
        item_id: '',
        name: '',
        category: '',
        quantity: '',
        unit: '',
        description: '',
    })

    const [formData, setFormData] = useState({
        quantity: '1',
        expected_return_date: '',
    })

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)

        const requestData = {
            item_id: item.item_id,
            name: item.name,
            quantity: Number(formData.quantity),
            category: item.category,
            expected_return_date: formData.expected_return_date.trim() || null,
        }

        try {

            const response = await createRequest(requestData)
            toast.success(response.message)

        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        } finally {
            setLoading(false)
            navigate('/inventario')
        }
    }

    useEffect(() => {

        if (itemData) {
            setItem({
                item_id: itemData._id,
                name: itemData.name,
                category: itemData.category,
                quantity: String(itemData.quantity),
                unit: itemData.unit,
                description: itemData.description
            })
        } else {
            navigate('/inventario')
        }

    }, [itemData])


    return (
        <div className="space-y-6">
            <div>
                <button
                    type="button"
                    onClick={() => navigate('/inventario')}
                    className="mb-4 flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-700"
                >
                    <ArrowLeft size={18} />
                    Voltar ao inventário
                </button>

                <h1 className="text-2xl font-bold text-gray-900">
                    Solicitar item
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Preencha os dados para solicitar o empréstimo de um item.
                </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-green-100 p-3">
                        <Package className="text-green-700" size={22} />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Dados do item
                        </h2>
                        <p className="text-sm text-gray-500">
                            Confira as informações do item selecionado.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-sm text-gray-500">Nome</p>
                        <p className="mt-1 font-medium text-gray-900">
                            {item.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Categoria</p>
                        <p className="mt-1 font-medium text-gray-900">
                            {item.category}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Disponível no inventário</p>
                        <p className="mt-1 font-medium text-gray-900">
                            {item.quantity} {item.unit}
                        </p>
                    </div>

                    {
                        item.description && (
                            <div>
                                <p className="text-sm text-gray-500">Descrição</p>
                                <p className="mt-1 font-medium text-gray-900">
                                    {item.description}
                                </p>
                            </div>
                        )
                    }

                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
                <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-lg bg-green-100 p-3">
                        <ClipboardList className="text-green-700" size={22} />
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Dados da solicitação
                        </h2>
                        <p className="text-sm text-gray-500">
                            Informe a quantidade e a previsão de devolução.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label
                            htmlFor="quantity"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Quantidade
                        </label>

                        <input
                            id="quantity"
                            name="quantity"
                            type="number"
                            min="1"
                            max={item.quantity}
                            step="1"
                            required
                            value={formData.quantity}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />

                        <p className="mt-1 text-xs text-gray-500">
                            Máximo disponível: {item.quantity} {item.unit}
                        </p>
                    </div>

                    {
                        item.category.toLocaleLowerCase() != "insumo" && (
                            <div>
                                <label
                                    htmlFor="expected_return_date"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Data prevista de devolução
                                </label>
                                <input
                                    id="expected_return_date"
                                    name="expected_return_date"
                                    type="date"
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    value={formData.expected_return_date}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                                />
                            </div>
                        )
                    }
                </div>

                <div className="mt-8 flex justify-end gap-3 border-t border-gray-100 pt-5">
                    <button
                        type="button"
                        onClick={() => navigate('/inventario')}
                        disabled={loading}
                        className="cursor-pointer rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="flex cursor-pointer items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
                    >
                        {
                            loading ? (
                                <>
                                    <LoaderCircle className='animate-spin' size={18} />
                                    Solicitando...
                                </>
                            ) : (
                                <>
                                    <Send size={16} />
                                    Solicitar item</>
                            )
                        }
                    </button>
                </div>
            </form>
        </div>
    )
}
