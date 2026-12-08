import { Image, Modal, Popconfirm } from "antd";
import { useState } from "react";
import { LuCalendar, LuClock, LuEllipsisVertical, LuImage, LuPencil, LuTrash2, LuUser } from "react-icons/lu";

const CardAvisos = ({ id, dataHora, nome, conteudo }) => {
    const [mostrarModal, setMostrarModal] = useState(false);
    return (
        <div className="border border-slate-300 bg-white px-4 py-2 flex rounded-lg items-center shadow-xs relative overflow-hidden">
            <div className="flex-1" onClick={() => {
                setMostrarModal(true)
            }}>
                <h1 className="font-bold text-sm">{nome}</h1>
                {/* <Tag variant="outlined" color={"blue"} className="text-[10px]!">{status}</Tag> */}
                <div className="flex items-center gap-2 text-xs mt-2 text-slate-500">
                    <h1>{new Date(dataHora).toLocaleDateString()} {new Date(dataHora).toLocaleTimeString()}</h1>
                </div>
            </div>
            <Modal
                open={mostrarModal}
                onCancel={() => {
                    setMostrarModal(false)
                }}
                onOk={() => {
                    setMostrarModal(false)
                }}
                title={nome}
            >
                    <p>{conteudo}</p>
            </Modal>
        </div>
    );
}

export default CardAvisos;