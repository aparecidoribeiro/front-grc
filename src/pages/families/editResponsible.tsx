
import { useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAppSelector } from '@/store/hooks'
import { IMaskInput } from 'react-imask'
import { updateMember } from '@/services/families'
import useFamilies from '@/utils/useFamilies'
import { toast } from 'react-toastify'
import axios from 'axios'

export function EditResponsible() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [loading, setLoading] = useState(false)

    const responsible = useAppSelector((state) => state.families.families.
        find((family) => family._id == id)?.members.find((member) => member.relationship == "admin")
    )

    const { getData } = useFamilies()

    const [initialData, setInitialData] = useState({})
    const [formData, setFormData] = useState({
        name: '',
        cpf: '',
        birth_date: '',
        phone: '',
        email: '',
    })

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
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

            const response = await updateMember(id!, responsible?._id!, formData)
            getData()
            toast.success(response.message)

        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        } finally {
            setLoading(false)
            navigate(`/familias/${id}`)
        }
    }

    useEffect(() => {
        if (responsible) {
            const data = {
                name: responsible.name,
                cpf: responsible.cpf,
                birth_date: responsible.birth_date,
                phone: responsible.phone!,
                email: responsible.email!
            }
            setFormData(data)
            setInitialData({ ...data })
        }
    }, [responsible])

    return (
        <div className="mx-auto max-w-3xl space-y-6">

            {/* Cabeçalho */}
            <div>
                <button
                    type="button"
                    onClick={() => navigate(`/familias/${id}`)}
                    className="mb-3 flex cursor-pointer items-center gap-2 text-sm text-gray-500 transition hover:text-green-700"
                >
                    <ArrowLeft size={18} />
                    Voltar para família
                </button>

                <h1 className="text-2xl font-bold text-gray-900">
                    Editar responsável
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Atualize os dados pessoais do responsável pela família.
                </p>
            </div>

            {/* Formulário */}
            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl border border-gray-200 bg-white p-6"
            >
                <div>
                    <h2 className="text-base font-semibold text-gray-900">
                        Dados pessoais
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Atualize as informações do responsável.
                    </p>
                </div>

                {/* Nome */}
                <div className="space-y-2">
                    <Label htmlFor="name">Nome completo</Label>

                    <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Nome completo"
                        required
                    />
                </div>

                {/* CPF e nascimento */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="cpf">CPF</Label>

                        <IMaskInput
                            id="cpf"
                            name="cpf"
                            mask="000.000.000-00"
                            value={formData.cpf}
                            onAccept={(value) => { setFormData({ ...formData, cpf: value }) }}
                            placeholder="000.000.000-00"
                            required
                            className="flex w-full rounded-md border border-input bg-background px-2 py-1 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="birth_date">Data de nascimento</Label>

                        <Input
                            id="birth_date"
                            name="birth_date"
                            type="date"
                            value={formData.birth_date}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                {/* Telefone e e-mail */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="phone">Telefone</Label>

                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="(00) 00000-0000"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">E-mail</Label>

                        <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="email@exemplo.com"
                            required
                        />
                    </div>
                </div>

                {/* Botões */}
                <div className="flex justify-end gap-3 border-t pt-5">
                    <button
                        type="button"
                        onClick={() => navigate(`/familias/${id}`)}
                        className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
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
                                    Salvar alterações</>
                            )
                        }
                    </button>
                </div>
            </form>
        </div>
    )
}
