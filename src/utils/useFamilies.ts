import { getFamilies, getMyFamilie } from "@/services/families"
import { useAppDispatch } from "@/store/hooks"
import { setFamilies, setFamily } from "@/store/slices/familiesSlice"

function useFamilies() {
    const dispatch = useAppDispatch()

    async function getData() {

        const response = await getFamilies()
        dispatch(setFamilies(response))

    }

    async function getDataMyFamilie(id: string) {
        const response = await getMyFamilie(id)
        dispatch(setFamily(response))
    }

    return { getData, getDataMyFamilie }
}

export default useFamilies