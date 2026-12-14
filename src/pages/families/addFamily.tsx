import { IMaskInput } from "react-imask"
import { useState } from 'react'
import { ArrowLeft, LoaderCircle, Save, UserRound, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { createFamily } from '@/services/families'
import { toast } from "react-toastify"
import axios from "axios"
import useFamilies from "@/utils/useFamilies"

export function AddFamily() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const { getData } = useFamilies()

  const initialFormData = {
    user: {
      name: "",
      cpf: "",
      birth_date: "",
      phone: "",
      email: "",
      password: "",
    },
    family: {
      production_type: "",
    },
  };

  const [formData, setFormData] = useState({
    user: {
      name: '',
      cpf: '',
      birth_date: '',
      phone: '',
      email: '',
      password: '',
    },
    family: {
      production_type: '',
    },
  })

  function handleUserChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        [name]: value,
      },
    }))
  }

  function handleFamilyChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      family: {
        ...prev.family,
        [name]: value,
      },
    }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setLoading(true)

    try {

      const response = await createFamily(formData)
      setFormData(initialFormData)
      getData()
      toast.success(response.message)

    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.detail || "Erro ao criar família!")
      }
    } finally {
      setLoading(false)
      navigate('/familias')
    }

  }

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={() => navigate('/familias')}
          className="mb-4 flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-700"
        >
          <ArrowLeft size={18} />
          Voltar para famílias
        </button>

        <h1 className="text-2xl font-bold text-gray-900">
          Nova família
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Cadastre o responsável e as informações iniciais da família.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Dados do responsável */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-3">
              <UserRound size={22} className="text-green-700" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Dados do responsável
              </h2>

              <p className="text-sm text-gray-500">
                Informe os dados pessoais do responsável familiar.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                Nome completo
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.user.name}
                onChange={handleUserChange}
                placeholder="Digite o nome completo"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="cpf" className="mb-2 block text-sm font-medium text-gray-700">
                CPF
              </label>

              <IMaskInput
                id="cpf"
                mask="000.000.000-00"
                name="cpf"
                type="text"
                required
                onAccept={(value) => setFormData({ ...formData, user: { ...formData.user, cpf: value } })}
                value={formData.user.cpf}
                placeholder="000.000.000-00"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="birth_date" className="mb-2 block text-sm font-medium text-gray-700">
                Data de nascimento
              </label>

              <input
                id="birth_date"
                name="birth_date"
                type="date"
                required
                value={formData.user.birth_date}
                onChange={handleUserChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-700">
                Telefone
              </label>

              <IMaskInput
                id="phone"
                name="phone"
                mask="(00) 00000-0000"
                type="tel"
                required
                value={formData.user.phone}
                onAccept={(value) => setFormData({ ...formData, user: { ...formData.user, phone: value } })}
                placeholder="(00) 00000-0000"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                E-mail
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.user.email}
                onChange={handleUserChange}
                placeholder="exemplo@email.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                Senha de acesso
              </label>

              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.user.password}
                onChange={handleUserChange}
                placeholder="Digite uma senha"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>
          </div>
        </div>

        {/* Dados da família */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-3">
              <Users size={22} className="text-green-700" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Dados da família
              </h2>

              <p className="text-sm text-gray-500">
                Informe o tipo de produção da família.
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor="production_type"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Tipo de produção
            </label>

            <input
              id="production_type"
              name="production_type"
              type="text"
              required
              value={formData.family.production_type}
              onChange={handleFamilyChange}
              placeholder="Ex.: Hortaliças, Fruticultura..."
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>
        </div>

        {/* Ações */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/familias')}
            className="cursor-pointer rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
          >
            {
              loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={18} />
                  Cadastrando...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Cadastrar família
                </>
              )
            }
          </button>
        </div>
      </form>
    </div>
  )
}
