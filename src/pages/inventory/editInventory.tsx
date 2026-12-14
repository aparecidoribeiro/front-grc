
import { useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react'
import { data, useNavigate, useParams } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks'
import { toast } from 'react-toastify'
import { updateInventory } from '@/services/inventory'
import useInventory from '@/utils/useInventory'
import axios from 'axios'

export function EditInventory() {
    const navigate = useNavigate()
    const { id } = useParams()

    const item = useAppSelector((state) => state.inventory.inventory
        .find((item) => item._id === id)
    )

    const { getDataInventory } = useInventory()

    const [loading, setLoading] = useState(false)
    const [initialData, setInitialData] = useState({})
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        quantity: '',
        unit: '',
        description: ''
    })

    function handleChange(
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) {
        const { name, value } = event.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const verifyValues = JSON.stringify(formData) === JSON.stringify(initialData)

        if (verifyValues) {
            toast.info("Não existem alterações para salvar.")
            return
        }

        setLoading(true)

        try {

            const data = {
                ...formData,
                quantity: Number(formData.quantity)
            }

            const response = await updateInventory(id!, data)
            getDataInventory()
            toast.success(response.message)
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        } finally {
            setLoading(false)
            navigate(`/inventario`)
        }
    }

    useEffect(() => {

        if (item) {
            const data = {
                name: item.name,
                category: item.category,
                quantity: String(item.quantity),
                unit: item.unit,
                description: item.description
            }

            setFormData(data)
            setInitialData({ ...data })
        } else {
            navigate(`/inventario`)
        }

    }, [item])

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            {/* Cabeçalho */}
            <div>
                <button
                    onClick={() => navigate('/inventario')}
                    className="mb-4 flex cursor-pointer items-center gap-2 text-sm text-gray-500 transition hover:text-green-700"
                >
                    <ArrowLeft size={18} />
                    Voltar ao inventário
                </button>

                <h1 className="text-2xl font-semibold text-gray-800">
                    Editar item
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Atualize as informações do item cadastrado no inventário.
                </p>
            </div>

            {/* Formulário */}
            <form
                onSubmit={handleSubmit}
                className="max-w-3xl space-y-6 rounded-xl border border-gray-200 bg-white p-6"
            >
                <div className="grid gap-5 sm:grid-cols-2">
                    {/* Nome */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                            Nome do item
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
                            placeholder="Ex: Enxada"
                        />
                    </div>

                    {/* Categoria */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                            Categoria
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                            className="w-full cursor-pointer rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
                        >
                            <option value="">Selecione uma categoria</option>
                            <option value="ferramenta">Ferramenta</option>
                            <option value="insumo">Insumo</option>
                            <option value="maquina">Máquina</option>
                        </select>
                    </div>

                    {/* Quantidade */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                            Quantidade
                        </label>

                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            min="0"
                            required
                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
                            placeholder="Ex: 15"
                        />
                    </div>

                    {/* Unidade */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                            Unidade de medida
                        </label>

                        <select
                            name="unit"
                            value={formData.unit}
                            onChange={handleChange}
                            required
                            className="w-full cursor-pointer rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
                        >
                            <option value="">Selecione uma unidade</option>
                            <option value="unidade">Unidade</option>
                            <option value="kg">Kg</option>
                            <option value="litro">Litro</option>
                            <option value="pacote">Pacote</option>
                            <option value="saco">Saco</option>
                        </select>
                    </div>
                </div>

                {/* Descrição */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                        Descrição
                    </label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
                        placeholder="Descreva o item..."
                    />
                </div>

                {/* Botões */}
                <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                    <button
                        type="button"
                        onClick={() => navigate('/inventario')}
                        className="cursor-pointer rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="flex cursor-pointer items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
                    >
                        {
                            loading ? (
                                <>
                                    <LoaderCircle className="animate-spin" size={18} />
                                    Salvando...
                                </>
                            ) : (
                                <>
                                    <Save size={18} />
                                    Salvar alterações
                                </>
                            )
                        }
                    </button>
                </div>
            </form>
        </div>
    )
}
