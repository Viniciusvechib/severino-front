import { useState } from "react";
import { useBuscarVisitantes, useDeletarVisitante } from "../../hooks/visitantesHooks";
import { App, Button, Drawer, Form, Image, Input, Popconfirm, Select, Table, Tag } from "antd";
import { LuPencil, LuPlus, LuTrash2, LuUser } from "react-icons/lu";
import { URL } from "../../services";
const VisitantesAdmin = () => {

    const [gavetaCriar, setGavetaCriar] = useState(false);
    const [gavetaEditar, setGavetaEditar] = useState(false);
    const [formEditar] = Form.useForm();
    const { notification } = App.useApp()
    const { data: visitantes = [], isLoading: loadingVisitantes } = useBuscarVisitantes("/visitantes");
    const { mutate: deletarVisitante } = useDeletarVisitante();


    function deletar(id) {
        deletarVisitante(id, {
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
                <h1 className="text-xl font-bold">Visitantes</h1>
            </div>
            <Table
                dataSource={visitantes || []}
                rowKey={"id"}
                loading={loadingVisitantes}
            >
                <Table.Column
                    title={"Foto"}
                    className="w-12.5"
                    render={(_, visitante) => {
                        return visitante.foto ? (
                            <Image
                                width={50}
                                height={50}
                                className="rounded"
                                src={`${URL}/uploads/${visitante.foto}`}
                            />
                        ) : (
                            <LuUser
                                size={40}
                                className="w-15 pr-4 text-slate-400"
                            />
                        )
                    }}
                />
                <Table.Column
                    title={"Nome"}
                    dataIndex={"nome"}
                />
                <Table.Column
                    title={"Cpf"}
                    dataIndex={"cpf"}
                    render={(cpf) => cpf || "Não cadastrado"}
                />
                <Table.Column
                    title={"Tipo de visitante"}
                    dataIndex={"tipo"}
                />

                <Table.Column
                    title={"Ações"}
                    className="w-25"
                    render={(_, visitante) => (
                        <div className="flex gap-4">
                            <Popconfirm
                                title="Aviso:"
                                description="Deseja realmente apagar?"
                                okText="Sim"
                                cancelText="Não"
                                onConfirm={() => deletar(visitante.id)}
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

export default VisitantesAdmin;