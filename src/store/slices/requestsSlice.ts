
import type { requestResponse } from "@/services/request";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


interface RequestsState {
    requests: requestResponse[]
}

const initialState: RequestsState = {
    requests: []
}

const requestsSlice = createSlice({
    name: "requests",
    initialState,
    reducers: {
        setRequests: (state, action: PayloadAction<requestResponse[]>) => {
            state.requests = action.payload
        }
    }
})

export const { setRequests } = requestsSlice.actions

export default requestsSlice.reducer