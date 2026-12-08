import { Image, Popconfirm } from "antd";
import { useState } from "react";
import { LuCalendar, LuClock, LuEllipsisVertical, LuImage, LuPencil, LuTrash2, LuUser } from "react-icons/lu";

const CardEncomendas = ({ id, dataHora, status, nome, foto }) => {
    const [mostrarIcones, setMostrarIcones] = useState(false);
    return (
        <div className="border border-slate-300 bg-white px-4 flex rounded-lg items-center shadow-xs relative overflow-hidden">
           

            <div className="flex-1  p-4">
                <h1 className="font-bold text-sm">{nome}</h1>
                {/* <Tag variant="outlined" color={"blue"} className="text-[10px]!">{status}</Tag> */}
                <div className="flex items-center gap-2 text-xs mt-2 text-slate-500">
                    <h1>{new Date(dataHora).toLocaleDateString()} {new Date(dataHora).toLocaleTimeString()}</h1>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <h1>{status}</h1>

                </div>
            </div> {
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
        </div>
    );
}

export default CardEncomendas;