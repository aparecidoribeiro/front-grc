
import { useAppSelector } from '@/store/hooks'
import useFamilies from '@/utils/useFamilies'
import { Users, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'

export function MyFamily() {

    const family = useAppSelector((state) => state.families.family)
    const user = useAppSelector((state) => state.auth.user)
    const [loading, setLoading] = useState(true)

    const { getDataMyFamilie } = useFamilies()

    useEffect(() => {
        if (!family) {
            if (user?.family_id) {
                getDataMyFamilie(user.family_id)
                setLoading(false)
            }
        } else {
            setLoading(false)
        }


    }, [])

    const responsible = family?.members.find((member) => member.relationship == "admin")

    return (
        <div className="space-y-6">
            {/* Cabeçalho */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-800">
                    Minha Família
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Visualize as informações da sua família cadastrada na associação.
                </p>
            </div>

            {/* Informações da família */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-green-100 p-3">
                        <Users className="text-green-700" size={22} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-gray-800">
                            Informações da família
                        </h2>

                        <p className="text-sm text-gray-500">
                            Dados gerais da sua família
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-sm text-gray-500">Tipo de produção</p>
                        <p className="mt-1 font-medium text-gray-800">
                            {loading ? "--" : family?.production_type}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Total de integrantes</p>
                        <p className="mt-1 font-medium text-gray-800">
                            {loading ? "--" : family?.members_count}
                        </p>
                    </div>
                </div>
            </div>

            {/* Responsável */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-lg bg-green-100 p-3">
                        <UserRound className="text-green-700" size={22} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-gray-800">
                            Responsável familiar
                        </h2>

                        <p className="text-sm text-gray-500">
                            Dados do responsável pelo cadastro da família
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-sm text-gray-500">Nome completo</p>
                        <p className="mt-1 font-medium text-gray-800">
                            {loading ? "--" : responsible?.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">CPF</p>
                        <p className="mt-1 font-medium text-gray-800">
                            {loading ? "--" : responsible?.cpf}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Telefone</p>
                        <p className="mt-1 font-medium text-gray-800">
                            {loading ? "--" : responsible?.phone}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">E-mail</p>
                        <p className="mt-1 font-medium text-gray-800">
                            {loading ? "--" : responsible?.email}
                        </p>
                    </div>
                </div>
            </div>

            {/* Integrantes */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="mb-5">
                    <h2 className="font-semibold text-gray-800">
                        Integrantes da família
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Pessoas cadastradas na sua família
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-gray-200 text-gray-500">
                                <th className="pb-3 font-medium">Nome</th>
                                <th className="pb-3 font-medium">CPF</th>
                                <th className="pb-3 font-medium">Nascimento</th>
                                <th className="pb-3 font-medium">Parentesco</th>
                            </tr>
                        </thead>

                        <tbody>
                            {

                                family?.members && (
                                    family!.members.map((member) => (
                                        <tr
                                            key={member._id}
                                            className="border-b border-gray-100 last:border-0"
                                        >
                                            <td className="py-4 font-medium text-gray-800">
                                                {member.name}
                                            </td>

                                            <td className="py-4 text-gray-600">
                                                {member.cpf}
                                            </td>

                                            <td className="py-4 text-gray-600">
                                                {new Date(`${member.birth_date}T00:00:00`).toLocaleDateString('pt-BR')}
                                            </td>

                                            <td className="py-4 text-gray-600">
                                                {member.relationship}
                                            </td>
                                        </tr>
                                    ))
                                )

                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
