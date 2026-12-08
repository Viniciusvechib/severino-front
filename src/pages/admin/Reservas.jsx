import { useState } from "react";
import { useBuscarReservas, useDeletarReserva } from "../../hooks/reservaHooks";
import { App, Button, Drawer, Form, Input, Popconfirm, Select, Table, Tag } from "antd";
import { LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
const Reservas = () => {

    const [gavetaCriar, setGavetaCriar] = useState(false);
    const [gavetaEditar, setGavetaEditar] = useState(false);
    const [formEditar] = Form.useForm();
    const { notification } = App.useApp()
    const { data: reservas = [], isLoading: loadingReservas } = useBuscarReservas("/reservas");
    const { mutate: deletarReserva } = useDeletarReserva();

    
    function deletar(id) {
        deletarReserva(id, {
            onSuccess: (res) => {
                notification[res.type]({
                    placement: "bottomRight",
                    description: res.description
                })
            },
            onError: (error) => {
                notification[error.response.type]({
                    placement: "bottomRight",
                    description: error.response.description
                })
            }
        })
    }


    return (
        <>
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold">Reservas</h1>
            </div>
            <Table
                dataSource={reservas || []}
                rowKey={"id"}
                loading={loadingReservas}
            >
                <Table.Column
                    title={"Espaço"}
                    dataIndex={["espaco", "nome"]}
                />
                <Table.Column
                    title={"Início"}
                    dataIndex={"horario_inicial"}
                />
                <Table.Column
                    title={"Fim"}
                    dataIndex={"horario_final"}
                />
                <Table.Column
                    title={"Dia"}
                    dataIndex={"data"}
                />
                <Table.Column
                    title={"Status"}
                    dataIndex={"status"}
                />
                <Table.Column
                    title={"Condomínio"}
                    dataIndex={["espaco", "condominio", "nome"]}
                />
                <Table.Column
                    title={"Ações"}
                    className="w-25"
                    render={(_, reserva) => (
                        <div className="flex gap-4">
                            <Popconfirm
                                title="Aviso:"
                                description="Deseja realmente apagar?"
                                okText="Sim"
                                cancelText="Não"
                                onConfirm={() => deletar(reserva.id)}
                            >
                                <Button
                                    icon={<LuTrash2 className="cursor-pointer" />}
                                    shape="circle"
                                    type="primary"
                                    size="large"
                                />

                            </Popconfirm>
                        </div>
                    )}
                />
            </Table>
        </>
    );
}

export default Reservas;