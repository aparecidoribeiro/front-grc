import { getRequest, getRequestUser } from "@/services/request"
import { useAppDispatch } from "@/store/hooks"
import { setRequests } from "@/store/slices/requestsSlice"


function useRequests() {

    const dispatch = useAppDispatch()

    async function getDataRequests() {
        const response = await getRequest()

        dispatch(setRequests(response))
    }

    async function getDataRequestsUser() {
        const response = await getRequestUser()

        dispatch(setRequests(response))
    }

    return { getDataRequests, getDataRequestsUser }

}

export default useRequests