import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


interface DashboardState {
    data: {
        families_len: number | null
        inventory_len: number | null
        requests_len: number | null
        events_len: number | null
    }
}

const initialState: DashboardState = {
    data: {
        families_len: null,
        inventory_len: null,
        requests_len: null,
        events_len: null
    }
}

const dashboardSlice = createSlice({
    name: "dashboard",
    initialState,
    reducers: {
        setDashboard: (state, action: PayloadAction<DashboardState["data"]>) => {
            state.data = action.payload
        }
    }
})

export const { setDashboard } = dashboardSlice.actions

export default dashboardSlice.reducer