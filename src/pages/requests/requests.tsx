import { ApproveRequestDialog } from '@/components/ui/approveRequestDialog'
import { useEffect, useMemo, useState } from 'react'
import {
    Check,
    Clock,
    Package,
    Search,
    X,
    ClipboardList,
} from 'lucide-react'
import { useAppSelector } from '@/store/hooks'
import { RejectRequestDialog } from '@/components/ui/rejectRequestDialog'
import { ConfirmPickupDialog } from '@/components/ui/confirmPickupDialog'
import { ConfirmReturnDialog } from '@/components/ui/confirmReturnDialog'
import useRequests from '@/utils/useRequests'
import { approveRequest, pickupRequest, rejectRequest, returnRequest, type requestResponse } from '@/services/request'
import { toast } from 'react-toastify'
import axios from 'axios'

type RequestStatus =
    | 'pending'
    | 'approved'
    | 'borrowed'
    | 'completed'
    | 'rejected'


export function Requests() {
    const user = useAppSelector((state) => state.auth.user)
    const [selectedRequest, setSelectedRequest] = useState<requestResponse | null>(null)
    const [isApproveDialogOpen, setIsApproveDialogOpen] = useState(false)
    const [isPickupDialogOpen, setIsPickupDialogOpen] = useState(false)
    const [isRetunrDialogOpen, setIsReturnDialogOpen] = useState(false)

    const isAdmin = user?.role === 'admin'

    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('pending')
    const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false)
    const requests = useAppSelector((state) => state.requests.requests)

    const { getDataRequests, getDataRequestsUser } = useRequests()

    const filteredRequests = useMemo(() => {
        return requests.filter((request) => {
            const matchesSearch =
                request.item_name.toLowerCase().includes(search.toLowerCase()) ||
                request.requested_by.toLowerCase().includes(search.toLowerCase()) ||
                request.family_id.toLowerCase().includes(search.toLowerCase())

            const matchesStatus =
                statusFilter === 'all' || request.status === statusFilter.trim()

            const matchesUser =
                isAdmin || request.family_admin.name === user?.name

            return matchesSearch && matchesStatus && matchesUser
        })

    }, [search, statusFilter, isAdmin, user?.name, requests])


    const reverseRequests = [...filteredRequests].reverse()

    function handleApprove(request: requestResponse) {
        setSelectedRequest(request)
        setIsApproveDialogOpen(true)
    }

    async function confirmApprove() {
        if (!selectedRequest) return

        try {
            const response = await approveRequest(selectedRequest.id)
            toast.success(response.message)
            getDataRequests()
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        }

        setSelectedRequest(null)
    }


    function handleReject(request: requestResponse) {
        setSelectedRequest(request)
        setIsRejectDialogOpen(true)
    }

    async function confirmReject() {
        if (!selectedRequest) return

        try {
            const response = await rejectRequest(selectedRequest.id)
            toast.success(response.message)
            getDataRequests()
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        }

        setSelectedRequest(null)
    }

    function handleReturn(request: requestResponse) {
        setSelectedRequest(request)
        setIsReturnDialogOpen(true)
    }

    async function confirmReturn() {
        if (!selectedRequest) return

        try {
            const response = await returnRequest(selectedRequest.id)
            toast.success(response.message)
            getDataRequests()
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        }

        setSelectedRequest(null)
    }

    function handlePickup(request: requestResponse) {
        setSelectedRequest(request)
        setIsPickupDialogOpen(true)
    }

    async function confirmPickup() {
        if (!selectedRequest) return

        try {
            const response = await pickupRequest(selectedRequest.id)
            toast.success(response.message)
            getDataRequests()
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.detail)
            }
        }

        setSelectedRequest(null)
    }

    function getStatusStyle(status: RequestStatus) {
        const styles: Record<RequestStatus, string> = {
            pending: 'bg-yellow-100 text-yellow-700',
            approved: 'bg-blue-100 text-blue-700',
            borrowed: 'bg-purple-100 text-purple-700',
            completed: 'bg-green-100 text-green-700',
            rejected: 'bg-red-100 text-red-700',
        }

        return styles[status]
    }

    function getStatusLabel(status: RequestStatus) {
        const label: Record<RequestStatus, string> = {
            pending: 'Pendente',
            approved: 'Aprovado',
            borrowed: 'Emprestado',
            completed: 'Concluído',
            rejected: 'Rejeitado',
        }

        return label[status]

    }

    const pendingCount = requests.filter(
        (request) => request.status === 'pending'
    ).length

    const borrowedCount = requests.filter(
        (request) => request.status === 'borrowed'
    ).length

    const completedCount = requests.filter(
        (request) => request.status === 'completed'
    ).length

    useEffect(() => {

        setLoading(true)
        if (isAdmin && requests.length <= 0) {
            getDataRequests()
        } else if (requests.length <= 0) {
            getDataRequestsUser()
        }
        setLoading(false)

    }, [requests])


    return (
        <div className="space-y-6">
            {/* Cabeçalho */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Requisições
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    {isAdmin
                        ? 'Gerencie as solicitações de itens realizadas pelas famílias.'
                        : 'Acompanhe suas solicitações de itens do inventário.'}
                </p>
            </div>

            {/* Indicadores */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Pendentes
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-gray-900">
                                {loading ? "--" : pendingCount}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-yellow-100 p-3">
                            <Clock className="text-yellow-700" size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Em empréstimo
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-gray-900">
                                {loading ? "--" : borrowedCount}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-purple-100 p-3">
                            <Package className="text-purple-700" size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Concluídos
                            </p>
                            <h3 className="mt-2 text-2xl font-bold text-gray-900">
                                {loading ? "--" : completedCount}
                            </h3>
                        </div>

                        <div className="rounded-lg bg-green-100 p-3">
                            <Check className="text-green-700" size={22} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Lista de requisições */}
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Lista de requisições
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            {filteredRequests.length} solicitações encontradas
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Buscar requisição..."
                                className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 sm:w-64"
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="cursor-pointer rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-green-600"
                        >
                            <option value="all">Todos os status</option>
                            <option value="pending">Pendente</option>
                            <option value="approved ">Aguardando retirada</option>
                            <option value="borrowed">Emprestado</option>
                            <option value="completed">Concluído</option>
                            <option value="rejected">Rejeitado</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="px-5 py-4 font-medium">Item</th>

                                {isAdmin && (
                                    <th className="px-5 py-4 font-medium">Solicitante</th>
                                )}

                                <th className="px-5 py-4 font-medium">Quantidade</th>
                                <th className="px-5 py-4 font-medium">Solicitação</th>
                                <th className="px-5 py-4 font-medium">Devolução prevista</th>
                                <th className="px-5 py-4 font-medium">Status</th>
                                <th className="px-5 py-4 text-right font-medium">Ações</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {reverseRequests.map((request) => (
                                <tr key={request.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <p className="font-medium text-gray-900">
                                            {request.item_name}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {request.category}
                                        </p>
                                    </td>

                                    {isAdmin && (
                                        <td className="px-5 py-4">
                                            <p className="font-medium text-gray-900">
                                                {request.family_admin.name}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {request.family_admin.cpf}
                                            </p>
                                        </td>
                                    )}

                                    <td className="px-5 py-4 text-gray-700">
                                        {request.quantity}
                                    </td>

                                    <td className="px-5 py-4 text-gray-700">
                                        {request.created_at}
                                    </td>

                                    <td className="px-5 py-4 text-gray-700">
                                        {request.expected_return_date}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(request.status)}`}
                                        >
                                            {getStatusLabel(request.status)}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            {isAdmin && request.status === 'pending' && (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleApprove(request)}
                                                        title="Aprovar"
                                                        className="cursor-pointer rounded-lg bg-green-50 p-2 text-green-700 transition hover:bg-green-100"
                                                    >
                                                        <Check size={18} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleReject(request)}
                                                        title="Rejeitar"
                                                        className="cursor-pointer rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </>
                                            )}

                                            {isAdmin &&
                                                request.status === 'approved' && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handlePickup(request)}
                                                        className="cursor-pointer rounded-lg bg-green-700 px-3 py-2 text-xs font-medium text-white transition hover:bg-green-800"
                                                    >
                                                        Confirmar retirada
                                                    </button>
                                                )}

                                            {isAdmin &&
                                                request.status === 'borrowed' && request.category !== 'insumo' && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleReturn(request)}
                                                        className="cursor-pointer rounded-lg bg-green-700 px-3 py-2 text-xs font-medium text-white transition hover:bg-green-800"
                                                    >
                                                        Confirmar devolução
                                                    </button>
                                                )}

                                            {/* {((isAdmin && request.status !== 'pending') ||
                                                (!isAdmin && request.status !== 'aguardando retirada')) && (
                                                    <span className="text-xs text-gray-400">
                                                        Sem ações
                                                    </span>
                                                )} */}

                                            {
                                                (isAdmin && request.status == "completed") && (
                                                    <span className="text-xs text-gray-400">
                                                        Sem ações
                                                    </span>
                                                )
                                            }


                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredRequests.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={isAdmin ? 7 : 6}
                                        className="px-5 py-12 text-center"
                                    >
                                        <ClipboardList
                                            size={32}
                                            className="mx-auto mb-3 text-gray-300"
                                        />

                                        <p className="font-medium text-gray-700">
                                            Nenhuma requisição encontrada
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Não existem solicitações correspondentes aos filtros.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ApproveRequestDialog
                open={isApproveDialogOpen}
                onOpenChange={setIsApproveDialogOpen}
                itemName={selectedRequest?.item_name ?? ''}
                onConfirm={confirmApprove}
            />

            <RejectRequestDialog
                open={isRejectDialogOpen}
                onOpenChange={setIsRejectDialogOpen}
                itemName={selectedRequest?.item_name ?? ''}
                onConfirm={confirmReject}
            />

            <ConfirmPickupDialog
                open={isPickupDialogOpen}
                onOpenChange={setIsPickupDialogOpen}
                itemName={selectedRequest?.item_name ?? ''}
                onConfirm={confirmPickup}
            />
            <ConfirmReturnDialog
                open={isRetunrDialogOpen}
                onOpenChange={setIsReturnDialogOpen}
                itemName={selectedRequest?.item_name ?? ''}
                onConfirm={confirmReturn}
            />
        </div >
    )
}
