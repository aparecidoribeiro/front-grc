import { getEvents } from "@/services/event"
import { useAppDispatch } from "@/store/hooks"
import { setEvents } from "@/store/slices/eventsSlice"


function useEvents() {

    const dispatch = useAppDispatch()

    async function getDataEvents() {

        const response = await getEvents()
        dispatch(setEvents(response))

    }

    return { getDataEvents }

}

export default useEvents