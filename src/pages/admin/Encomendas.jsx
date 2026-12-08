import { useState } from "react";
import { useBuscarEncomendas, useCriarEncomenda, useEditarEncomenda, useDeletarEncomenda } from "../../hooks/encomendaHooks";
import { App, Button, Drawer, Form, Input, Popconfirm, Select, Table, Tag } from "antd";
import { LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import { useBuscarUsuarios } from "../../hooks/usuarioHooks";

const Encomendas = () => {

    const [gavetaCriar, setGavetaCriar] = useState(false);
    const [gavetaEditar, setGavetaEditar] = useState(false);
    const [formEditar] = Form.useForm();
    const { notification } = App.useApp()
    const { data: usuarios } = useBuscarUsuarios("/usuarios");
    const { data: encomendas = [], isLoading: loadingEncomendas } = useBuscarEncomendas("/encomendas");
    const { mutate: criarEncomenda, isPending: loadingCriar, reset: resetarFormulario } = useCriarEncomenda();
    const { mutate: editarEncomenda, isPending: loadingEditar } = useEditarEncomenda();
    const { mutate: deletarEncomenda } = useDeletarEncomenda();

    function criar(dados) {
        criarEncomenda(dados, {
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
        editarEncomenda(dados, {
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
        deletarEncomenda(id, {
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
                <h1 className="text-xl font-bold">Encomendas</h1>
                <Button
                    icon={<LuPlus />}
                    type="primary"
                    shape="round"
                    onClick={() => setGavetaCriar(true)}
                >
                    Nova encomenda
                </Button>
            </div>
            <Table
                dataSource={encomendas || []}
                rowKey={"id"}
                loading={loadingEncomendas}
            >
                <Table.Column
                    title={"Nome"}
                    dataIndex={"nome"}
                    rowKey={"nome"}
                />
                <Table.Column
                    title={"Destinatário"}
                    dataIndex={["pertence", "nome"]}
                    rowKey={"nome"}
                />
                <Table.Column
                    title={"Quem recebeu"}
                    dataIndex={["recebidoPor", "nome"]}
                    rowKey={"nome"}
                />
                <Table.Column
                    title={"Status"}
                    // dataIndex={["status"]}
                    render={(_, linha) => (
                        <Tag
                            variant="outlined"
                            color={linha.status == "aguardando" ? "#FF00FF" : "green"}>
                            {linha.status}
                        </Tag>
                    )}
                    rowKey={"nome"}
                    className="capitalize"
                />
                <Table.Column
                    title={"Ações"}
                    className="w-25"
                    render={(_, encomenda) => (
                        <div className="flex gap-4">
                            <Button
                                onClick={() => {
                                    // formEditar.setFieldValue("id", encomenda.id);
                                    // formEditar.setFieldValue("nome", encomenda.nome);
                                    formEditar.setFieldsValue({ ...encomenda })
                                    setGavetaEditar(true)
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
                                onConfirm={() => deletar(encomenda.id)}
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
                        <Input placeholder="Digite o nome da encomenda" />
                    </Form.Item>
                    <Form.Item
                        label="Destinatário"
                        name={"usuario_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Escolher destinatário"
                            showSearch={{ optionFilterProp: "label" }}
                            options={(usuarios || []).map(usuario => {
                                return {
                                    label: usuario.nome,
                                    value: usuario.id
                                }
                            })}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Quem recebeu"
                        name={"recebido_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Escolher recebedor"
                            showSearch={{ optionFilterProp: "label" }}
                            options={(usuarios || []).map(usuario => {
                                return {
                                    label: usuario.nome,
                                    value: usuario.id
                                }
                            })}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Observações"
                        name={"observacao"}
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
                        label="Nome"
                        name={"nome"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Input placeholder="Digite o nome da encomenda" />
                    </Form.Item>
                    <Form.Item
                        label="Destinatário"
                        name={"usuario_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Escolher destinatário"
                            showSearch={{ optionFilterProp: "label" }}
                            options={(usuarios || []).map(usuario => {
                                return {
                                    label: usuario.nome,
                                    value: usuario.id
                                }
                            })}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Quem recebeu"
                        name={"recebido_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Escolher recebedor"
                            showSearch={{ optionFilterProp: "label" }}
                            options={(usuarios || []).map(usuario => {
                                return {
                                    label: usuario.nome,
                                    value: usuario.id
                                }
                            })}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Observações"
                        name={"observacao"}
                    >
                        <Input.TextArea />
                    </Form.Item>
                    <Form.Item
                        label="Status"
                        name={"status"}
                    >
                        <Select
                            placeholder="selecione o status"
                            options={[
                                {
                                    label: "Aguardando",
                                    value: "aguardando"
                                },
                                {
                                    label:"Entregue",
                                    value:"entregue"
                                }
                            ]}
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

export default Encomendas;