import type { AttendanceResponse, Event } from "@/services/event";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface EventsState {
    events: Event[],
    attendance: AttendanceResponse | null
}

const initialState: EventsState = {
    events: [],
    attendance: null
}

const eventsSlice = createSlice({
    name: "events",
    initialState,
    reducers: {
        setEvents: (state, action: PayloadAction<Event[]>) => {
            state.events = action.payload
        },
        setAttendance: (state, action: PayloadAction<AttendanceResponse>) => {
            state.attendance = action.payload
        }
    }
})

export const { setEvents, setAttendance } = eventsSlice.actions

export default eventsSlice.reducer