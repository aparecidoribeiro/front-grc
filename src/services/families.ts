import api from './api'

export interface Member {
    _id?: string,
    name: string,
    cpf: string,
    birth_date: string,
    relationship?: string,
    email?: string,
    phone?: string
}

interface MemberAdminCreate {
    name: string,
    cpf: string,
    birth_date: string,
    phone: string
    email: string,
    password: string
}

interface FamilyAdminCreate {
    production_type: string
}

interface FamilyCreate {
    user: MemberAdminCreate,
    family: FamilyAdminCreate
}

export interface Family {
    _id: string,
    production_type: string,
    members_count: number,
    members: Member[]
}

interface Response {
    message: string
}

export async function getFamilies(): Promise<Family[]> {

    const response = await api.get<Family[]>('/families')

    return response.data
}

export async function getMyFamilie(id: string): Promise<Family> {

    const response = await api.get<Family>(`/families/${id}`)
    
    return response.data
}

export async function createFamily(data: FamilyCreate): Promise<Response> {
    const response = await api.post<Response>('/users', data)

    return response.data
}

export async function deleteMember(family_id: string, member_id: string): Promise<Response> {
    const response = await api.delete(`/families/${family_id}/members/${member_id}`)

    return response.data
}

export async function createMember(family_id: string, data: Member): Promise<Response> {
    const response = await api.post(`/families/${family_id}/members`, data)

    return response.data
}

export async function updateMember(family_id: string, member_id: string, data: Member): Promise<Response> {
    const response = await api.put(`/families/${family_id}/members/${member_id}`, data)

    return response.data
}
