import type { Family } from "@/services/families";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


interface FamiliesState {
    families: Family[]
    family: Family | null
}

const initialState: FamiliesState = {
    families: [],
    family: null
}

const familiesSlice = createSlice({
    name: "families",
    initialState,
    reducers: {
        setFamilies: (state, action: PayloadAction<Family[]>) => {
            state.families = action.payload
        },
        setFamily: (state, action: PayloadAction<Family>) => {
            state.family = action.payload
        }
    }
})

export const { setFamilies, setFamily } = familiesSlice.actions

export default familiesSlice.reducer