import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import { ProtectedRoute } from "./ProtectedRoute"
import { GuestRoute } from "./GuestRoute"

import Login from "@/pages/login"
import { MainLayout } from "@/components/layout/MainLayout"
import Dashboard from "@/pages/dashboard"
import Families from "@/pages/families"
import { Details } from "@/pages/families/details"
import { EditMember } from "@/pages/families/editMember"
import { AddMember } from "@/pages/families/addMember"
import { EditResponsible } from "@/pages/families/editResponsible"
import { MyFamily } from "@/pages/families/myFamily"
import { Inventory } from "@/pages/inventory/inventory"
import { EditInventory } from "@/pages/inventory/editInventory"
import { AddInventory } from "@/pages/inventory/addInventory"
import { RequestInventory } from "@/pages/inventory/requestInventory"
import { AddFamily } from "@/pages/families/addFamily"
import { Requests } from "@/pages/requests/requests"
import Events from "@/pages/events"
import AddEvent from "@/pages/events/addEvent"
import EditEvent from "@/pages/events/editEvent"
import ListAttendance from "@/pages/events/listAttendance"



const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>

                <Route element={<GuestRoute />}>
                    <Route path="/login" element={<Login />} />
                </Route>

                <Route element={<MainLayout />}>

                    {/* Rotas de admin*/}
                    <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                        <Route path="/" element={<Dashboard />} />


                        <Route path="/caixa" element={<h1>Tela Caixa</h1>} />

                        <Route path="/inventario/:id/editar" element={<EditInventory />} />
                        <Route path="/inventario/adicionar" element={<AddInventory />} />


                        <Route path="/familias" element={<Families />} />
                        <Route path="/familias/nova" element={<AddFamily />} />
                        <Route path="/familias/:id" element={<Details />} />
                        <Route path="/familias/:id/responsavel/editar" element={<EditResponsible />} />
                        <Route path="/familias/:id/membros/:memberId/editar" element={<EditMember />} />
                        <Route path="/familias/:id/membros/adicionar" element={<AddMember />} />


                    </Route>

                    {/* Rotas de admin e user*/}
                    <Route element={<ProtectedRoute allowedRoles={["admin", "user"]} />}>
                        <Route path="/inventario" element={<Inventory />} />
                        <Route path="/inventario/:id/solicitar" element={<RequestInventory />} />

                        <Route path="/requisicoes" element={<Requests />} />


                        <Route path="/eventos" element={<Events />} />
                        <Route path="/eventos/novo" element={<AddEvent />} />
                        <Route path="/eventos/:id/editar" element={<EditEvent />} />
                        <Route path="/eventos/:id/presenca" element={<ListAttendance />} />


                    </Route>

                    <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
                        <Route path="/minha-familia" element={<MyFamily />} />
                    </Route>

                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes    