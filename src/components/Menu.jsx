import { useState } from "react";
import { Button, Drawer } from "antd";
import { BsFillGrid3X3GapFill, BsPeopleFill } from "react-icons/bs";
import { FaMobileScreen } from "react-icons/fa6";
import { LuBell, LuCalendar, LuGroup, LuHouse, LuMail, LuPlus, LuShoppingCart, LuStar } from "react-icons/lu";
import { useNavigate } from "react-router";

const Menu = () => {
    const [abrirGaveta, setAbrirGaveta] = useState(false);
    const [abrirGavetaV, setAbrirGavetaV] = useState(false);
    const navigate = useNavigate()

    return (
        <>
            <div className="bg-white py-3 flex *:flex-1 *:flex *:flex-col *:items-center">
                <div>
                    <LuHouse size={18} />
                    <h1 className="text-xs mt-1">Dashboard</h1>
                </div>
                
                <button
                    type="button"
                    onClick={() => setAbrirGaveta(true)}
                >
                    <BsFillGrid3X3GapFill size={18} />
                    <h1 className="text-xs mt-1">Menu</h1>
                </button>
                <button onClick={() => setAbrirGavetaV(true)}>
                    <div className="border-3 border-blue-700 w-12 h-12 flex items-center justify-center rounded-full text-blue-700 -mt-6 bg-white">
                        <LuPlus size={24} />
                    </div>
                </button>
                <div>
                    <LuShoppingCart size={18} />
                    <h1 className="text-xs mt-1">Marketplace</h1>
                </div>
                <div>
                    <FaMobileScreen size={18} />
                    <h1 className="text-xs mt-1">Acessos</h1>
                </div>
            </div>
            <Drawer
                placement="bottom"
                open={abrirGaveta}
                onClose={() => setAbrirGaveta(false)}
                defaultSize={550}>
                <h1 className="text-2xl font-bold mb-5">Menu</h1>
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 border-2 border-slate-300 rounded-md p-3" onClick={() => {
                        navigate("/avisos")
                    }}>
                        <LuBell
                            size={15}
                        />
                        <h1 className="text-md font-semibold">Avisos</h1>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-slate-300 rounded-md p-3" onClick={() => {
                        navigate("/minhas-reservas")
                    }}>
                        <LuCalendar
                            size={15}
                        />
                        <h1 className="text-md font-semibold">Reservas</h1>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-slate-300 rounded-md p-3" onClick={() => {
                        navigate("/encomendas")
                    }}>
                        <LuMail
                            size={15}
                        />
                        <h1 className="text-md font-semibold">Encomendas</h1>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-slate-300 rounded-md p-3" onClick={() => {
                        navigate("/visitantes")
                    }}>
                        <LuStar
                            size={15}
                        />
                        <h1 className="text-md font-semibold">Visitantes</h1>
                    </div>
                </div>
            </Drawer>

            <Drawer
                placement="bottom"
                open={abrirGavetaV}
                onClose={() => setAbrirGavetaV(false)}
                defaultSize={400}>
                <h1 className="text-2xl font-bold mb-5">Acesso Rápido</h1>
                <div className="grid gap-4">
                    <div className="flex items-center gap-2 border-2 border-slate-300 rounded-lg p-3">
                        <BsPeopleFill
                            size={15}
                        />
                        <h1 className="text-md font-semibold">Novo Visitante</h1>
                    </div>
                    <div className="flex items-center gap-2 border-2      rounded-md p-3 border-slate-300" onClick={() => {
                        navigate("/reservas");
                        setAbrirGavetaV(false);
                    }}>
                        <LuCalendar
                            size={15}
                        />
                        <h1 className="text-md font-semibold">Nova Reserva de Espaço</h1>
                    </div>
                </div>
            </Drawer>
        </>
    );
}

export default Menu;