import { useState } from "react";
import { useBuscarEspacos, useCriarEspaco, useEditarEspaco, useDeletarEspaco } from "../../hooks/espacoHooks";
import { App, Button, Drawer, Form, Input, Popconfirm, Select, Table, Tag } from "antd";
import { LuPencil, LuPlus, LuTrash2 } from "react-icons/lu";
import { useBuscarCondominios } from "../../hooks/condominioHooks";
const Espacos = () => {

    const [gavetaCriar, setGavetaCriar] = useState(false);
    const [gavetaEditar, setGavetaEditar] = useState(false);
    const [formEditar] = Form.useForm();
    const { notification } = App.useApp()
    const { data: espacos = [], isLoading: loadingEspacos } = useBuscarEspacos("/espacos");
    const { data: condominios = [], isLoading: loadingCondominios } = useBuscarCondominios("/condominios");
    const { mutate: criarEspaco, isPending: loadingCriar, reset: resetarFormulario } = useCriarEspaco();
    const { mutate: editarEspaco, isPending: loadingEditar } = useEditarEspaco();
    const { mutate: deletarEspaco } = useDeletarEspaco();

    function criar(dados) {
        criarEspaco(dados, {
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
        editarEspaco(dados, {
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
        deletarEspaco(id, {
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
                <h1 className="text-xl font-bold">Espacos</h1>
                <Button
                    icon={<LuPlus />}
                    type="primary"
                    shape="round"
                    onClick={() => setGavetaCriar(true)}
                >
                    Novo espaco
                </Button>
            </div>
            <Table
                dataSource={espacos || []}
                rowKey={"id"}
                loading={loadingEspacos}
            >
                <Table.Column
                    title={"Nome"}
                    dataIndex={"nome"}
                />
                <Table.Column
                    title={"Condomínio"}
                    dataIndex={["condominio", "nome"]}
                />
                <Table.Column
                    title={"Ações"}
                    className="w-25"
                    render={(_, espaco) => (
                        <div className="flex gap-4">
                            <Button
                                onClick={() => {
                                    // formEditar.setFieldValue("id", espaco.id);
                                    // formEditar.setFieldValue("nome", espaco.nome);
                                    formEditar.setFieldsValue({ ...espaco })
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
                                onConfirm={() => deletar(espaco.id)}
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
                        <Input placeholder="Digite o nome do espaço" />
                    </Form.Item>
                    <Form.Item
                        label="Condomínio"
                        name={"condominio_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select 
                            placeholder="Escolha o condomínio"
                            options={(condominios || []).map(condominio => {
                                return {
                                    label:condominio.nome,
                                    value:condominio.id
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
                        <Input placeholder="Digite o nome do espaço" />
                    </Form.Item>
                    <Form.Item
                        label="Condomínio"
                        name={"condominio_id"}
                        rules={[{ required: true, message: "Campo obrigatório" }]}
                    >
                        <Select 
                            placeholder="Escolha o condomínio"
                            options={(condominios || []).map(condominio => {
                                return {
                                    label:condominio.nome,
                                    value:condominio.id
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

export default Espacos;