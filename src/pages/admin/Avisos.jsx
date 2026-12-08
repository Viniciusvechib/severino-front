import { useState } from "react";
import { useBuscarAvisos, useCriarAviso, useEditarAviso, useDeletarAviso } from "../../hooks/avisosHooks";
import { App, Button, Drawer, Form, Input, Popconfirm, Select, Table, Tag } from "antd";
import { LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import { useBuscarUsuarios } from "../../hooks/usuarioHooks";

const Avisos = () => {

    let usuario = JSON.parse(sessionStorage.getItem("usuario"));
    const [gavetaCriar, setGavetaCriar] = useState(false);
    const [gavetaEditar, setGavetaEditar] = useState(false);
    const [formEditar] = Form.useForm();
    const { notification } = App.useApp()
    const { data: usuarios } = useBuscarUsuarios("/usuarios");
    const { data: avisos = [], isLoading: loadingAvisos } = useBuscarAvisos(`/avisos?condominio_id=${usuario.condominio_id}`);
    const { mutate: criarAviso, isPending: loadingCriar, reset: resetarFormulario } = useCriarAviso();
    const { mutate: editarAviso, isPending: loadingEditar } = useEditarAviso();
    const { mutate: deletarAviso } = useDeletarAviso();

    function criar(dados) {
        dados.condominio_id = usuario.condominio_id;
        criarAviso(dados, {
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
        editarAviso(dados, {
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
        deletarAviso(id, {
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
                <h1 className="text-xl font-bold">Avisos</h1>
                <Button
                    icon={<LuPlus />}
                    type="primary"
                    shape="round"
                    onClick={() => setGavetaCriar(true)}
                >
                    Novo aviso
                </Button>
            </div>
            <Table
                dataSource={avisos || []}
                rowKey={"id"}
                loading={loadingAvisos}
            >
                <Table.Column
                    title={"Nome"}
                    dataIndex={"nome"}
                    rowKey={"nome"}
                />
                <Table.Column
                    title={"Conteudo"}
                    dataIndex={"conteudo"}
                    rowKey={"conteudo"}
                />
                <Table.Column
                    title={"Ações"}
                    className="w-25"
                    render={(_, aviso) => (
                        <div className="flex gap-4">
                            <Button
                                icon={
                                    <LuPencil
                                        onClick={() => {
                                            // formEditar.setFieldValue("id", aviso.id);
                                            // formEditar.setFieldValue("nome", aviso.nome);
                                            formEditar.setFieldsValue({ ...aviso })
                                            setGavetaEditar(true)
                                        }}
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
                                onConfirm={() => deletar(aviso.id)}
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
                        <Input placeholder="Digite o nome da aviso" />
                    </Form.Item>
                    <Form.Item
                        label="Observações"
                        name={"conteudo"}
                    >
                        <Input.TextArea />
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
                        label="Status"
                        name={"status"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Alterar status"
                            options={[{
                                label: "Entregue",
                                value: "Entregue"
                            }]}
                        />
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

export default Avisos;