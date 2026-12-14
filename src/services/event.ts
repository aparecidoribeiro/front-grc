import api from "./api"

type EventType = 'meeting' | 'event'

export interface Event {
    _id: string
    title: string
    description: string
    type: EventType
    date: string
    start_time: string
    location: string
}

interface EventCreate {
    title: string
    description: string
    type: EventType
    date: string
    start_time: string
    location: string
}

export interface FamilyAttendance {
    family_id: string
    admin_name: string
    present: boolean
}

export interface AttendanceResponse {
    _id: string
    event_id: string
    families: FamilyAttendance[]
    created_at: string
    updated_at: string
}

interface Response {
    message: string
}

export async function getEvents(): Promise<Event[]> {
    const response = await api.get<Event[]>('/events')

    return response.data
}

export async function createEvents(data: EventCreate): Promise<Response> {
    const response = await api.post<Response>('/events', data)

    return response.data
}

export async function deleteEvents(id: string): Promise<Response> {
    const response = await api.delete<Response>(`/events/${id}`)

    return response.data
}


export async function updateEvent(id: string, data: EventCreate): Promise<Response> {
    const response = await api.patch<Response>(`/events/${id}`, data)

    return response.data
}

export async function getAttendance(id: string): Promise<AttendanceResponse> {

    const response = await api.get<AttendanceResponse>(`/events${id}`)

    return response.data

}