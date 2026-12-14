import api from "./api";

export interface Inventory {
    _id: string,
    name: string,
    category: string,
    quantity: number,
    unit: string,
    description: string
}

export interface InventoryCreate {
    name: string,
    category: string,
    quantity: number,
    unit: string,
    description?: string | null
}

interface Response {
    message: string
}

export async function getInventory(): Promise<Inventory[]> {
    const response = await api.get<Inventory[]>('/inventory')

    return response.data
}

export async function createInventory(data: InventoryCreate): Promise<Response> {
    const response = await api.post<Response>('/inventory', data)

    return response.data
}

export async function deleteInventory(id: string): Promise<Response> {
    const response = await api.delete<Response>(`/inventory/${id}`)

    return response.data
}

export async function updateInventory(id: string, data: Partial<InventoryCreate>): Promise<Response> {
    const response = await api.patch<Response>(`/inventory/${id}`, data)

    return response.data
}