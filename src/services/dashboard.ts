import api from "./api"


interface DashboardResponse {
    families_len: number
    inventory_len: number
    requests_len: number
    events_len: number
}


export async function getDashboard(): Promise<DashboardResponse> {

    const response = await api.get<DashboardResponse>("/dashboard")

    return response.data
}