import { App, Button, Drawer, Form, Input, Select, Upload } from "antd";
import { useEffect, useState } from "react";
import { LuArrowLeft, LuCamera, LuUser } from "react-icons/lu";
import CardVisitantes from "../components/CardVisitantes";
import { useBuscarVisitantes, useCriarVisitante, useDeletarVisitante } from "../hooks/visitantesHooks";
import { useNavigate } from "react-router"

const Visitantes = () => {

    const usuario = JSON.parse(sessionStorage.getItem("usuario"))
    const [mostrarForm, setMostrarForm] = useState(false);
    const [imagem, setImagem] = useState(null);
    const [imagemPreview, setImagemPreview] = useState(null);
    const { notification } = App.useApp();
    const { data: visitantes = [], isFetched: visitantesFetched } = useBuscarVisitantes();
    const { mutate: criarVisitante, isPending: criarPending } = useCriarVisitante();
    const { mutate: deletarVisitante, isPending: deletarPending } = useDeletarVisitante();
    const navigate = useNavigate()

    useEffect(() => {
        return () => {
            if (imagemPreview) URL.revokeObjectURL(imagemPreview);
        };
    }, [imagemPreview]);

    function criar(dados) {
        const dadosVisitante = { ...dados, usuario_id: usuario.id };
        if (imagem) dadosVisitante.foto = imagem;

        criarVisitante(dadosVisitante, {
            onSuccess: ({type, description}) => {
                setMostrarForm(false);
                setImagem(null);
                notification[type]({ description });
            }
        })
    }
    function deletar(id) {
        deletarVisitante(id, {
            onSuccess: ({type, description}) => {
                setMostrarForm(false);
                notification[type]({ description });
            }
        })
    }

    function fecharForm() {
        setMostrarForm(false);
        setImagem(null);
    }


    return (
        <div className="h-dvh flex flex-col">
            <div className="bg-primary shadow-lg p-4 text-white flex items-center justify-center fixed w-full top-0 left-0 z-10">
                <div className="absolute left-3 flex items-center">
                    <button onClick={() => {
                        navigate(-1)
                    }}>
                        <LuArrowLeft
                            size={23}
                        />
                    </button>
                </div>
                <h1 className="text-lg font-bold">Novo Visitante</h1>
            </div>
            <div className="flex-1 p-4 flex flex-col gap-2 pt-20">
                {
                    visitantesFetched && visitantes.map(visitante => (
                        <CardVisitantes
                        key={`V-${visitante.id}`}
                            id={visitante.id}
                            cpf={visitante.cpf}
                            tipo={visitante.tipo}
                            nome={visitante.nome}
                            foto={visitante.foto}
                            deletar={deletar}
                        />
                    ))
                }
            </div>
            <div className="p-4">
                <Button type="primary" onClick={() => {
                    setMostrarForm(true)
                }} className="w-full">
                    Novo Visitante
                </Button>
            </div>
            <Drawer
                title="Novo visitante"
                open={mostrarForm}
                onClose={fecharForm}
            >
                <Form
                    onFinish={criar}
                    encType="multipart/form-data"
                >
                    <div className="grid justify-center">
                        <Upload
                            accept="image/*"
                            maxCount={1}
                            showUploadList={false}
                            beforeUpload={(arquivo) => {
                                if (!arquivo.type.startsWith("image/")) {
                                    notification.error({
                                        description: "Selecione um arquivo de imagem."
                                    });
                                    return Upload.LIST_IGNORE;
                                }
                                return false;
                            }}
                            onChange={({ file }) => {
                                const arquivo = file.originFileObj || file;
                                setImagem(arquivo);
                                setImagemPreview(URL.createObjectURL(arquivo));
                            }}
                            className="flex justify-center"
                        >
                            <div className="border border-slate-300 h-25 w-25 flex justify-center items-center rounded-full mt-10 relative mb-5 m-auto cursor-pointer">
                                {imagemPreview
                                    ? <img src={imagemPreview} alt="Pré-visualização da imagem" className="h-full w-full object-cover" />
                                    : <LuUser size={40} />}
                                <div className="bg-blue-800 text-white absolute top-0 right-0 h-7 w-7 rounded-full flex justify-center items-center">
                                    <LuCamera />
                                </div>
                            </div>
                        </Upload>
                        <Form.Item label="CPF (Opcional)" name={"cpf"}>
                            <Input placeholder="000.000.000-00" />
                        </Form.Item>
                        <Form.Item label="Nome" name={"nome"}>
                            <Input placeholder="Digite o nome" />
                        </Form.Item>
                        <Form.Item label="Tipo de Visitantes" name={"tipo"}>
                            <Select
                                options={[
                                    {
                                        label: "Diarista",
                                        value: "Diarista"
                                    },
                                    {
                                        label: "Empregada Doméstica",
                                        value: "Empregada Doméstica"
                                    },
                                    {
                                        label: "Enfermeira(o)",
                                        value: "Enfermeira(o)"
                                    },
                                    {
                                        label: "Personal Trainer",
                                        value: "Personal Trainer"
                                    },
                                    {
                                        label: "Babá",
                                        value: "Babá"
                                    },
                                    {
                                        label: "Amigo",
                                        value: "Amigo"
                                    },
                                    {
                                        label: "Prestador de Serviço",
                                        value: "Prestador de Serviço"
                                    },
                                    {
                                        label: "Parente",
                                        value: "Parente"
                                    },
                                    {
                                        label: "Outro",
                                        value: "Outro"
                                    }
                                ]}
                                placeholder="Selecione um tipo"
                            />
                        </Form.Item>
                        <Button type="primary" htmlType="submit" className="mt-10">
                            Salvar
                        </Button>
                    </div>
                </Form>
            </Drawer>

        </div>
    );
}

export default Visitantes;