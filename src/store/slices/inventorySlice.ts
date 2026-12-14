    import type { Inventory } from "@/services/inventory";
    import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

    interface InventoryState {
        inventory: Inventory[]
    }

    const initialState: InventoryState = {
        inventory: []
    }

    const inventorySlice = createSlice({
        name: "inventory",
        initialState,
        reducers: {
            setInventory: (state, action: PayloadAction<Inventory[]>) => {
                state.inventory = action.payload
            }
        }
    })

    export const { setInventory } = inventorySlice.actions

    export default inventorySlice.reducer