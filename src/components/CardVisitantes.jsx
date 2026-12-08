import { Image, Popconfirm } from "antd";
import { useState } from "react";
import { LuCalendar, LuClock, LuEllipsisVertical, LuImage, LuPencil, LuTrash2, LuUser } from "react-icons/lu";

const CardVisitantes = ({ id, cpf, tipo, nome, deletar, foto }) => {
    const [mostrarIcones, setMostrarIcones] = useState(false);
    return (
        <div className="border border-slate-300 bg-white px-4 flex rounded-lg items-center shadow-xs relative overflow-hidden">
            {
                foto ? (
                    <Image
                        width={60}
                        height={60}
                        src={`http://localhost:8000/uploads/${foto}`}
                    />
                ) : (<LuUser
                    size={40}
                    className="w-15 pr-4 text-slate-400"
                />)
            }

            <div className="flex-1  p-4">
                <h1 className="font-bold text-sm">{nome}</h1>
                {/* <Tag variant="outlined" color={"blue"} className="text-[10px]!">{status}</Tag> */}
                <div className="flex items-center gap-2 text-xs mt-2 text-slate-500">
                    <h1>CPF: </h1>
                    {cpf}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <h1>{tipo}</h1>

                </div>
            </div>
            <div className="flex items-center relative">
                <LuEllipsisVertical onClick={() => setMostrarIcones(!mostrarIcones)} />
                <div className={`flex gap-2 absolute duration-200 ${mostrarIcones ? '-left-12' : 'left-10'}`}>
                    <Popconfirm
                        title="Aviso:"
                        description="Deseja realmente deletar essa reserva?"
                        okText="Sim"
                        cancelText="Não"
                        onConfirm={() => {
                            deletar(id);
                        }}
                    >
                        <div className="bg-red-500 h-7 w-7 p-1 flex items-center justify-center rounded-full">
                            <LuTrash2 size={15} />
                        </div>
                    </Popconfirm>
                </div>
            </div>
        </div>
    );
}

export default CardVisitantes;