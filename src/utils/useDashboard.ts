import { getDashboard } from "@/services/dashboard";
import { useAppDispatch } from "@/store/hooks";
import { setDashboard } from "@/store/slices/dashboardSlice";


function useDashboard() {
    const dispatch = useAppDispatch()

    async function getDataDashboard() {
        const response = await getDashboard()

        dispatch(setDashboard(response))
    }

    return { getDataDashboard }

}

export default useDashboard