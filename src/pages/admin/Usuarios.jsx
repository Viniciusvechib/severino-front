import { useState } from "react";
import { useBuscarUsuarios, useCriarUsuario, useEditarUsuario, useDeletarUsuario } from "../../hooks/usuarioHooks";
import { App, Button, Drawer, Form, Input, Popconfirm, Select, Table, Tag } from "antd";
import { LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import { useBuscarCondominios } from "../../hooks/condominioHooks";
import { useBuscarNiveis } from "../../hooks/niveisHooks";

const Usuarios = () => {

    const [gavetaCriar, setGavetaCriar] = useState(false);
    const [gavetaEditar, setGavetaEditar] = useState(false);
    const [formEditar] = Form.useForm();
    const { notification } = App.useApp()
    const { data: usuarios = [], isLoading: loadingUsuarios } = useBuscarUsuarios("/usuarios");
    const { data: condominios = [], isLoading: loadingCondominios } = useBuscarCondominios("/condominios");
    const { data: niveis = [], isLoading: loadingNiveis } = useBuscarNiveis("/niveis");
    const { mutate: criarUsuario, isPending: loadingCriar, reset: resetarFormulario } = useCriarUsuario();
    const { mutate: editarUsuario, isPending: loadingEditar } = useEditarUsuario();
    const { mutate: deletarUsuario } = useDeletarUsuario();

    function criar(dados) {
        criarUsuario(dados, {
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
        editarUsuario(dados, {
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
        deletarUsuario(id, {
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
                <h1 className="text-xl font-bold">Usuarios</h1>
                <Button
                    icon={<LuPlus />}
                    type="primary"
                    shape="round"
                    onClick={() => setGavetaCriar(true)}
                >
                    Novo usuario
                </Button>
            </div>
            <Table
                dataSource={usuarios || []}
                rowKey={"id"}
                loading={loadingUsuarios}
            >
                <Table.Column
                    title={"Nome"}
                    dataIndex={"nome"}
                />
                <Table.Column
                    title={"Email"}
                    dataIndex={"email"}
                />
                <Table.Column
                    title={"Nível"}
                    dataIndex={["nivel", "nome"]}
                />
                <Table.Column
                    title={"Condomínio"}
                    dataIndex={["condominio", "nome"]}
                />
                <Table.Column
                    title={"Ações"}
                    className="w-25"
                    render={(_, usuario) => (
                        <div className="flex gap-4">
                            <Button
                                onClick={() => {
                                    // formEditar.setFieldValue("id", usuario.id);
                                    // formEditar.setFieldValue("nome", usuario.nome);
                                    formEditar.setFieldsValue({ ...usuario })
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
                                onConfirm={() => deletar(usuario.id)}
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
                        <Input placeholder="Digite o nome da usuario" />
                    </Form.Item>
                    <Form.Item
                        label="Email"
                        name={"email"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Input placeholder="Digite o email"/>
                    </Form.Item>
                    <Form.Item
                        label="Senha"
                        name={"senha"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Input placeholder="Digite a senha"/>
                    </Form.Item>
                    <Form.Item
                        label="Condomínio"
                        name={"condominio_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Escolher condomínio"
                            showSearch={{ optionFilterProp: "label" }}
                            disabled={loadingCondominios}
                            options={(condominios || []).map(condominio => {
                                return {
                                    label: condominio.nome,
                                    value: condominio.id
                                }
                            })}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Nível"
                        name={"nivel_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Escolher nível"
                            showSearch={{ optionFilterProp: "label" }}
                            disabled={loadingNiveis}
                            options={(niveis || []).map(nivel => {
                                return {
                                    label: nivel.nome,
                                    value: nivel.id
                                }
                            })}
                        />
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
                        <Input placeholder="Digite o nome da usuario" />
                    </Form.Item>
                    <Form.Item
                        label="Email"
                        name={"email"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Input placeholder="Digite o email"/>
                    </Form.Item>
                    <Form.Item
                        label="Senha"
                        name={"senha"}
                    >
                        <Input placeholder="Digite a senha"/>
                    </Form.Item>
                    <Form.Item
                        label="Condomínio"
                        name={"condominio_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Escolher condomínio"
                            showSearch={{ optionFilterProp: "label" }}
                            disabled={loadingCondominios}
                            options={(condominios || []).map(condominio => {
                                return {
                                    label: condominio.nome,
                                    value: condominio.id
                                }
                            })}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Nível"
                        name={"nivel_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select
                            placeholder="Escolher nível"
                            showSearch={{ optionFilterProp: "label" }}
                            disabled={loadingNiveis}
                            options={(niveis || []).map(nivel => {
                                return {
                                    label: nivel.nome,
                                    value: nivel.id
                                }
                            })}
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

export default Usuarios;