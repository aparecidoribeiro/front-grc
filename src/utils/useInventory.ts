import { getInventory } from "@/services/inventory";
import { useAppDispatch } from "@/store/hooks";
import { setInventory } from "@/store/slices/inventorySlice";


function useInventory() {
    const dispatch = useAppDispatch()

    async function getDataInventory() {
        const response = await getInventory()

        dispatch(setInventory(
            Array.isArray(response) ? response : []
        ))
    }

    return { getDataInventory }

}

export default useInventory