import { Button } from "antd";
import { LuArrowLeft, LuPlus } from "react-icons/lu";
import { useNavigate } from "react-router";
import Card from "../components/Card";
import { useBuscarReservas } from "../hooks/reservaHooks";

const MinhasReservas = () => {
    const navigate = useNavigate();
    const usuario = JSON.parse(sessionStorage.getItem("usuario"));
    const {
        data: reservas = [],
        isFetched: reservasCarregou
    } = useBuscarReservas(`/reservas?id=${usuario.id}`);

    return (
        <div className="bg-slate-100 h-screen flex flex-col">
            <div className="bg-primary shadow-lg p-4 text-white flex items-center justify-center relative">
                <div className="absolute left-3 flex items-center">
                    <button onClick={() => {
                        navigate("/home")
                    }}>
                        <LuArrowLeft
                            size={23}
                        />
                    </button>
                </div>
                <h1 className="text-lg font-bold">Reservas</h1>
            </div>
            <div className="p-4">
                <Button
                    icon={<LuPlus
                        size={15}
                    />}
                    type="primary"
                    shape="round"
                    className="w-full font-semibold! mb-4"
                    onClick={() => {
                        navigate("/reservas")
                    }}
                >
                    Nova reserva
                </Button>

                <div className="grid gap-2">
                    {
                        reservasCarregou && reservas.map(reserva => (
                            <Card
                                key={reserva.id}
                                titulo={reserva.espaco.nome}
                                data={reserva.data}
                                horario={`${reserva.horario_inicial} - ${reserva.horario_final}`}
                                id={reserva.id}
                                espaco_id={reserva.espaco_id}
                                usuario_id={reserva.usuario_id}
                            />
                        ))
                    }
                </div>
            </div>
        </div>
    );
}

export default MinhasReservas;