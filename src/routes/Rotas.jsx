import { BrowserRouter, Route, Routes } from "react-router";
import Login from "../pages/Login";
import Home from "../pages/Home";
import RotasProtegidas from "./RotasProtegidas";
import Reserva from "../pages/Reserva";
import MinhasReservas from "../pages/MinhasReservas";
import PageLayout from "../layouts/PageLayout";
import Visitantes from "../pages/Visitantes";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Encomendas from "../pages/admin/Encomendas";
import MinhasEncomendas from "../pages/MinhasEncomendas";
import Avisos from "../pages/admin/Avisos";
import MeusAvisos from "../pages/MeusAvisos";
import Usuarios from "../pages/admin/Usuarios";
import Niveis from "../pages/admin/Niveis";
import Condominios from "../pages/admin/Condominios";
import Espacos from "../pages/admin/Espacos";
import Reservas from "../pages/admin/Reservas";
import VisitantesAdmin from "../pages/admin/Visitantes";
const Rotas = () => {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route element={<RotasProtegidas><PageLayout /></RotasProtegidas>}>
                        <Route path="home" element={<Home />} />
                        <Route path="reservas" element={<Reserva />} />
                        <Route path="minhas-reservas" element={<MinhasReservas />} />
                        <Route path="visitantes" element={<Visitantes />} />
                        <Route path="encomendas" element={<MinhasEncomendas />} />
                        <Route path="avisos" element={<MeusAvisos />} />
                    </Route>
                    <Route path="/admin" element={<RotasProtegidas><AdminLayout /></RotasProtegidas>}>
                        <Route index element={<Dashboard />} />
                        <Route path="encomendas" element={<Encomendas />} />
                        <Route path="avisos" element={<Avisos />} />
                        <Route path="usuarios" element={<Usuarios />} />
                        <Route path="niveis" element={<Niveis />} />
                        <Route path="condominios" element={<Condominios />} />
                        <Route path="espacos" element={<Espacos />} />
                        <Route path="reservas" element={<Reservas />} />
                        <Route path="visitantesadmin" element={<VisitantesAdmin />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default Rotas;