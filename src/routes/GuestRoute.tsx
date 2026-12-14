import { useAppSelector } from "@/store/hooks"
import { Navigate, Outlet } from "react-router-dom"

export function GuestRoute() {

    const { isAuthenticated, user } = useAppSelector(
        (state) => state.auth
    )

    if (isAuthenticated && user?.role == "admin") {
        return <Navigate to={"/"} replace />
    }
    else if (isAuthenticated && user?.role == "user") {
        return <Navigate to={"/minha-familia"} replace />
    }

    return <Outlet />

}