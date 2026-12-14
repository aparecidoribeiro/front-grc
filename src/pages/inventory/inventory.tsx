import { useEffect, useMemo, useState } from 'react'
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    ClipboardList,
} from 'lucide-react'
import { useAppSelector } from '@/store/hooks'
import { useNavigate } from 'react-router-dom'
import { DeleteInventoryDialog } from '@/components/ui/deleteInventoryDialog'
import useInventory from '@/utils/useInventory'
import { deleteInventory } from '@/services/inventory'
import { toast } from 'react-toastify'
import axios from 'axios'

export function Inventory() {
    const user = useAppSelector((state) => state.auth.user)
    const inventory = useAppSelector((state) => state.inventory.inventory)

    const { getDataInventory } = useInventory()
    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('Todas')
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
    const [selectedItem, setSelectedItem] = useState<{
        id: string
        name: string
    } | null>(null)

    const isAdmin = user?.role == 'admin'

    const filteredItems = useMemo(() => {
        return inventory.filter((item) => {
            const matchesSearch =
                item.name.toLowerCase().includes(search.toLowerCase())

            const matchesCategory =
                category === 'Todas' || item.category === category

            return matchesSearch && matchesCategory
        })
    }, [search, category, inventory])

    function handleRequest(itemId: String) {
        console.log('Solicitar item:', itemId)
    }

    function handleDelete(itemId: string, itemName: string) {
        setSelectedItem({
            id: itemId,
            name: itemName,
        })

        setIsDeleteDialogOpen(true)
    }

    async function confirmDelete() {
        if (!selectedItem) return

        try {

            const response = await deleteInventory(selectedItem.id)
            getDataInventory()
            toast.success(response.message)

        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        }

        setSelectedItem(null)
    }

    useEffect(() => {
        setLoading(true)

        if (inventory.length == 0) {
            getDataInventory()
        }
        setLoading(false)

    }, [])


    return (
        <div className="space-y-6">
            {/* Cabeçalho */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-800">
                        Inventário
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Consulte os itens disponíveis na associação.
                    </p>
                </div>

                {isAdmin && (
                    <button
                        onClick={() => navigate('/inventario/adicionar')}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
                    >
                        <Plus size={18} />
                        Novo item
                    </button>
                )}
            </div>

            {/* Pesquisa e filtros */}
            <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Pesquisar item..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600"
                    />
                </div>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="cursor-pointer rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
                >
                    <option value="Todas">Todas as categorias</option>
                    <option value="ferramenta">Ferramentas</option>
                    <option value="insumo">Insumos</option>
                    <option value="máquina">Máquinas</option>
                </select>
            </div>

            {/* Tabela */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 bg-gray-50 text-gray-500">
                                <th className="px-6 py-4 font-medium">Item</th>
                                <th className="px-6 py-4 font-medium">Categoria</th>
                                <th className="px-6 py-4 font-medium">Quantidade</th>
                                <th className="px-6 py-4 font-medium">Descrição</th>
                                <th className="px-6 py-4 text-right font-medium">Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredItems.map((item) => (
                                <tr
                                    key={item._id}
                                    className="border-b border-gray-100 last:border-0"
                                >
                                    <td className="px-6 py-4 font-medium text-gray-800">
                                        {item.name}
                                    </td>

                                    <td className="px-6 py-4 text-gray-600">
                                        {item.category}
                                    </td>

                                    <td className="px-6 py-4 text-gray-600">
                                        {item.quantity} {item.unit}
                                    </td>

                                    <td className="px-6 py-4 text-gray-600">
                                        {item.description}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-3">
                                            {isAdmin ? (
                                                <>
                                                    <button
                                                        onClick={() => navigate(`/inventario/${item._id}/editar`)}
                                                        title="Editar item"
                                                        className="rounded-md cursor-pointer p-2 text-gray-500 transition hover:bg-gray-100 hover:text-blue-600"
                                                    >
                                                        <Pencil size={18} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(item._id, item.name)}
                                                        title="Excluir item"
                                                        className="rounded-md cursor-pointer p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-600"

                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    onClick={() => navigate(`/inventario/${item._id}/solicitar`)}
                                                    className="flex cursor-pointer items-center gap-2 rounded-lg bg-green-700 px-3 py-2 text-xs font-medium text-white transition hover:bg-green-800"
                                                >
                                                    <ClipboardList size={15} />
                                                    Solicitar
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {loading && (
                                <p className='px-6 py-10 text-center text-gray-500'>Carregando informações...</p>
                            )}


                            {!loading && filteredItems.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-6 py-10 text-center text-gray-500"
                                    >
                                        Nenhum item encontrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <DeleteInventoryDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                itemName={selectedItem?.name ?? ''}
                onConfirm={confirmDelete}
            />
        </div>
    )
}
