import { configureStore } from "@reduxjs/toolkit"

import authSlice from "./slices/authSlice"
import familiesSlice from "./slices/familiesSlice"
import inventorySlice from "./slices/inventorySlice"
import requestsSlice from "./slices/requestsSlice"
import eventsSlice from "./slices/eventsSlice"
import dashboardSlice from "./slices/dashboardSlice"

export const store = configureStore({
    reducer: {
        auth: authSlice,
        families: familiesSlice,
        inventory: inventorySlice,
        requests: requestsSlice,
        events: eventsSlice,
        dashboard: dashboardSlice
    }
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch