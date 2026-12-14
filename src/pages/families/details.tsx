
import { ArrowLeft, Pencil, Plus, Trash2, Users } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { ConfirmDialog } from '@/components/ui/confirmDialog'
import { useAppSelector } from '@/store/hooks'
import { formatDate } from '@/utils/formatData'
import useFamilies from '@/utils/useFamilies'
import { deleteMember as deleteMemberApi } from '@/services/families'
import { toast } from 'react-toastify'
import axios from 'axios'

export function Details() {

  const navigate = useNavigate()

  const { id } = useParams()

  const family = useAppSelector((state) =>
    state.families.families.find((family) => family._id == id)
  )

  const responsible = family?.members.find((member) => member.relationship === "admin")

  const { getData } = useFamilies()

  const [memberToDelete, setMemberToDelete] = useState<{
    id: string
    name: string
  } | null>(null)

  async function deleteMember(idMember: any) {

    if (!id || !memberToDelete?.id) {
      toast.error("Não foi possível identificar a família ou o membro.");
      return;
    }

    try {
      const response = await deleteMemberApi(id, idMember)
      await getData()
      toast.success(response.message)

    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.detail)
      }
    }


  }

  useEffect(() => {

    if (!family) {
      getData()
    }

  }, [family])


  return (
    <div className="space-y-6">

      {/* Cabeçalho */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            onClick={() => navigate('/familias')}
            className="mb-3 cursor-pointer flex items-center gap-2 text-sm text-gray-500 transition hover:text-green-700"
          >
            <ArrowLeft size={18} />
            Voltar para famílias
          </button>

          <h1 className="text-2xl font-bold text-gray-900">
            Detalhes da família
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Consulte e gerencie as informações da família.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/familias/${id}/responsavel/editar`)}
          className="flex items-center cursor-pointer justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-800"
        >
          <Pencil size={18} />
          Editar responsável
        </button>
      </div>

      {/* Dados do responsável */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-base font-semibold text-gray-900">
          Dados do responsável
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs text-gray-500">Nome completo</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {responsible?.name}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">CPF</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {responsible?.cpf}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Data de nascimento</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {formatDate(responsible?.birth_date!)}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Telefone</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {responsible?.phone}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">E-mail</p>
            <p className="mt-1 text-sm font-medium text-gray-900">
              {responsible?.email}
            </p>
          </div>
        </div>
      </section >

      {/* Dados da família */}
      < section className="rounded-xl border border-gray-200 bg-white p-6" >
        <h2 className="mb-5 text-base font-semibold text-gray-900">
          Dados da família
        </h2>

        <div>
          <p className="text-xs text-gray-500">Tipo de produção</p>
          <p className="mt-1 text-sm font-medium text-gray-900">
            {family?.production_type}
          </p>
        </div>
      </section >

      {/* Integrantes */}
      < section className="rounded-xl border border-gray-200 bg-white p-6" >
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Integrantes da família
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {family?.members_count} integrantes cadastrados
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/familias/${id}/membros/adicionar`)}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-green-700 px-4 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
          >
            <Plus size={18} />
            Adicionar integrante
          </button>
        </div>

        <div className="space-y-3">
          {family?.members.map((member) => (
            < div
              key={member._id}
              className="flex flex-col justify-between gap-4 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-700">
                  <Users size={20} />
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {member.name}
                  </p>

                  <p className="text-xs text-gray-500">
                    {member.relationship}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-8">
                <div>
                  <p className="text-xs text-gray-500">CPF</p>
                  <p className="text-sm text-gray-700">{member.cpf}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Nascimento</p>
                  <p className="text-sm text-gray-700">
                    {formatDate(member.birth_date)}
                  </p>
                </div>
              </div>
              <div className='flex gap-2'>
                <button
                  type="button"
                  title="Editar membro"
                  onClick={() => {
                    if (member.relationship === "admin") {
                      navigate(`/familias/${id}/responsavel/editar`)
                    } else {
                      navigate(`/familias/${family._id}/membros/${member._id}/editar`)
                    }
                  }}
                  className="rounded-md cursor-pointer p-2 text-gray-500 transition hover:bg-gray-100 hover:text-blue-600"
                >
                  <Pencil size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMemberToDelete(
                      {
                        id: member._id,
                        name: member.name
                      })
                  }}
                  title="Excluir"
                  className="rounded-md cursor-pointer p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section >

      <ConfirmDialog
        open={!!memberToDelete}
        memberName={memberToDelete?.name ?? ''}
        onCancel={() => setMemberToDelete(null)}
        onConfirm={() => {
          deleteMember(memberToDelete?.id)
          setMemberToDelete(null)
        }}
      />

    </div >

  )
}
