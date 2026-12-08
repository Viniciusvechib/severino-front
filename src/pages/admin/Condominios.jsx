import { useState } from "react";
import { useBuscarCondominios, useCriarCondominio, useEditarCondominio, useDeletarCondominio } from "../../hooks/condominioHooks";
import { App, Button, Drawer, Form, Input, Popconfirm, Select, Table, Tag } from "antd";
import { LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
const Condominios = () => {

    const [gavetaCriar, setGavetaCriar] = useState(false);
    const [gavetaEditar, setGavetaEditar] = useState(false);
    const [formEditar] = Form.useForm();
    const { notification } = App.useApp()
    const { data: condominios = [], isLoading: loadingCondominios } = useBuscarCondominios("/condominios");
    const { mutate: criarCondominio, isPending: loadingCriar, reset: resetarFormulario } = useCriarCondominio();
    const { mutate: editarCondominio, isPending: loadingEditar } = useEditarCondominio();
    const { mutate: deletarCondominio } = useDeletarCondominio();

    function criar(dados) {
        criarCondominio(dados, {
            onSuccess: (res) => {
                setGavetaCriar(false)
                resetarFormulario()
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
    function editar(dados) {
        editarCondominio(dados, {
            onSuccess: (res) => {
                setGavetaEditar(false)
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
    function deletar(id) {
        deletarCondominio(id, {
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
                <h1 className="text-xl font-bold">Condominios</h1>
                <Button
                    icon={<LuPlus />}
                    type="primary"
                    shape="round"
                    onClick={() => setGavetaCriar(true)}
                >
                    Novo condominio
                </Button>
            </div>
            <Table
                dataSource={condominios || []}
                rowKey={"id"}
                loading={loadingCondominios}
            >
                <Table.Column
                    title={"Nome"}
                    dataIndex={"nome"}
                />
                <Table.Column
                    title={"Ações"}
                    className="w-25"
                    render={(_, condominio) => (
                        <div className="flex gap-4">
                            <Button
                                onClick={() => {
                                    // formEditar.setFieldValue("id", condominio.id);
                                    // formEditar.setFieldValue("nome", condominio.nome);
                                    formEditar.setFieldsValue({ ...condominio })
                                    setGavetaEditar(true);
                                }}
                                icon={
                                    <LuPencil
                                    />
                                }
                                shape="circle"
                                type="primary"
                                size="large"
                            />
                            <Popconfirm
                                title="Aviso:"
                                description="Deseja realmente apagar?"
                                okText="Sim"
                                cancelText="Não"
                                onConfirm={() => deletar(condominio.id)}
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
            <Drawer
                open={gavetaCriar}
                onClose={() => setGavetaCriar(false)}
                title={"Criar"}
            >
                <Form
                    layout="vertical"
                    onFinish={criar}
                >
                    <Form.Item
                        label="Nome"
                        name={"nome"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Input placeholder="Digite o nome da condominio" />
                    </Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={loadingCriar}
                    >
                        Enviar
                    </Button>
                </Form>
            </Drawer>

            <Drawer
                open={gavetaEditar}
                onClose={() => setGavetaEditar(false)}
                title={"Editar"}
            >
                <Form
                    layout="vertical"
                    form={formEditar}
                    onFinish={editar}
                >
                    <Form.Item
                        name={"id"}
                        hidden
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="Nome"
                        name={"nome"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Input placeholder="Digite o nome da condominio" />
                    </Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={loadingEditar}
                    >
                        Enviar
                    </Button>
                </Form>
            </Drawer>
        </>
    );
}

export default Condominios;