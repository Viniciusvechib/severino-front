import { NavLink } from "react-router";

const MenuAdmin = () => {
    return (
        <div className="bg-primary w-55 h-screen">
            <h1 className="leading-15 text-center text-2xl font-bold text-white">SEVERINO</h1>
            <nav className="flex flex-col gap-2 *:px-4 *:leading-10 *:text-white! *:[&.active]:bg-white! *:[&.active]:text-primary!">
                <NavLink end to="/admin">Dashboard</NavLink>
                <NavLink end to="/admin/encomendas">Encomendas</NavLink>
                <NavLink end to="/admin/usuarios">Usuários</NavLink>
                <NavLink end to="/admin/avisos">Avisos</NavLink>
                <NavLink end to="/admin/niveis">Niveis</NavLink>
                <NavLink end to="/admin/condominios">Condomínios</NavLink>
                <NavLink end to="/admin/espacos">Espaços</NavLink>
                <NavLink end to="/admin/reservas">Reservas</NavLink>
                <NavLink end to="/admin/visitantesadmin">Visitantes</NavLink>
            </nav>
        </div>
    );
}
 
export default MenuAdmin;