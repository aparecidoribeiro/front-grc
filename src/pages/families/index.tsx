
import { useEffect, useState } from 'react'
import { Eye, Pencil, Trash2, Plus, Search } from 'lucide-react'

import { useNavigate } from 'react-router-dom'
import { getFamilies } from '@/services/families'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setFamilies } from '@/store/slices/familiesSlice'
import useFamilies from '@/utils/useFamilies'

export default function Families() {

    const navigate = useNavigate()
    const [search, setSearch] = useState('')
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    const [loading, setLoading] = useState<boolean>(true)

    const dispacth = useAppDispatch()

    const familiesStore = useAppSelector((state) => state.families.families)

    const { getData } = useFamilies()

    useEffect(() => {

        function getDados() {
            if (familiesStore.length == 0) {
                getData()
                setLoading(false)
            } else {
                setLoading(false)
            }
        }

        getDados()

    }, [])


    const filteredFamilies = familiesStore.filter((family) => {
        const responsible = family.members.find(
            (member) => member.relationship === "admin"
        );

        return (
            responsible?.name.toLowerCase().includes(search.toLowerCase()) ||
            responsible?.cpf.includes(search)
        );
    });

    return (
        <div className="space-y-6">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Famílias
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Gerencie as famílias cadastradas na associação.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/familias/nova")}
                    className="cursor-pointer flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
                >
                    <Plus size={18} />
                    Nova família
                </button>
            </div>

            {/* Pesquisa */}
            <div className="relative max-w-md">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                    type="text"
                    placeholder="Pesquisar por nome ou CPF..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
            </div>

            {/* Tabela */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-gray-200 bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-600">
                                    Responsável
                                </th>

                                <th className="px-6 py-4 font-semibold text-gray-600">
                                    CPF
                                </th>

                                <th className="px-6 py-4 font-semibold text-gray-600">
                                    Integrantes
                                </th>

                                <th className="px-6 py-4 font-semibold text-gray-600">
                                    Produção
                                </th>

                                <th className="px-6 py-4 text-right font-semibold text-gray-600">
                                    Ações
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredFamilies.map((family) => {
                                const responsible = family.members.find((member) => member.relationship === "admin")

                                return (
                                    <tr key={family._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            {responsible?.name}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {responsible?.cpf}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {family.members_count}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {family.production_type}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    title="Visualizar"
                                                    onClick={() => navigate(`/familias/${family._id}`)}
                                                    className="rounded-md cursor-pointer p-2 text-gray-500 transition hover:bg-gray-100 hover:text-green-700"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}

                            {filteredFamilies.length === 0 && !loading && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-6 py-10 text-center text-gray-500"
                                    >
                                        Nenhuma família encontrada.
                                    </td>
                                </tr>
                            )}

                        </tbody>
                    </table>
                    {loading && (
                        <p className='px-6 py-10 text-center text-gray-500'>Carregando informações...</p>
                    )}
                </div>
            </div>

        </div>
    )
}
