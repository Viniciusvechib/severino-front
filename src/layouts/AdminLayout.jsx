import { Outlet } from "react-router";
import MenuAdmin from "../components/MenuAdmin";

const AdminLayout = () => {
    return ( 
        <div className="flex h-screen">
            <MenuAdmin />
            <div className="flex-1 p-4 h-screen overflow-auto">
                <Outlet />
            </div>
        </div>
     );
}

export default AdminLayout;