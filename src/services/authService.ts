import api from "./api"

interface LoginData {
    email: string,
    password: string
}

interface User {
    _id: string,
    name: string,
    email: string,
    role: "user" | "admin"
    family_id: string | null
}

interface LoginResponse {
    message: string,
    user: User
}

export async function login(data: LoginData): Promise<LoginResponse> {

    const response = await api.post<LoginResponse>('/auth/login', data)

    return response.data
}

export async function getMe(): Promise<User> {
    const response = await api.get<{ user: User }>('/auth/me')

    return response.data.user
}

export async function logout() {
    const response = await api.post('auth/logout')

    return response
}