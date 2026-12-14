import api from "./api"


interface Response {
    message: string
}

interface requestCreate {
    item_id: string,
    name: string,
    category: string,
    quantity: number,
    expected_return_date: string | null
}

type RequestStatus =
    | 'pending'
    | 'approved'
    | 'borrowed'
    | 'completed'
    | 'rejected'

export interface requestResponse {
    id: string;
    item_id: string;
    item_name: string;
    quantity: number;
    category: string,
    status: RequestStatus;
    created_at: string;
    expected_return_date: string | null;
    updated_at: string;
    requested_by: string;
    family_id: string;
    family_admin: {
        name: string;
        cpf: string;
    };
}

export async function getRequest(): Promise<requestResponse[]> {
    const response = await api.get<requestResponse[]>('/inventory_request')

    return response.data
}

export async function getRequestUser(): Promise<requestResponse[]> {
    const response = await api.get<requestResponse[]>('/inventory_request/mine')

    return response.data
}

export async function createRequest(data: requestCreate): Promise<Response> {
    const response = await api.post('/inventory_request', data)

    return response.data
}

export async function approveRequest(id: string): Promise<Response> {
    const response = await api.patch<Response>(`/inventory_request/${id}/approve`)

    return response.data
}

export async function rejectRequest(id: string): Promise<Response> {
    const response = await api.patch<Response>(`/inventory_request/${id}/reject`)

    return response.data
}

export async function pickupRequest(id: string): Promise<Response> {
    const response = await api.patch<Response>(`/inventory_request/${id}/pickup`)

    return response.data
}


export async function returnRequest(id: string): Promise<Response> {
    const response = await api.patch<Response>(`/inventory_request/${id}/return`)

    return response.data
}