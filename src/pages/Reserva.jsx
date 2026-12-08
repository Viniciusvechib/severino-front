import { App, Button, Calendar, DatePicker, Drawer, Form, Input, notification, Popconfirm, TimePicker } from "antd";
import { ptBR } from "date-fns/locale";
import { useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { BsArrowRightShort } from "react-icons/bs";
import { LuArrowBigRight, LuArrowLeft, LuArrowRightFromLine, LuArrowRightToLine, LuArrowUpRight, LuImage } from "react-icons/lu";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useNavigate } from "react-router";
import "react-day-picker/style.css";
import { AXIOS } from "../services";

const Reserva = () => {
    const navigate = useNavigate();
    const usuario = JSON.parse(sessionStorage.getItem("usuario"));
    const { notification } = App.useApp();
    const [mostrarForm, setMostrarForm] = useState(false);
    const [espacoSelecionado, setEspacoSelecionado] = useState("");
    const [data, setData] = useState(new Date());
    const [espacos, setEspacos] = useState([]);
    const [formReserva] = Form.useForm();

    async function buscarEspacos() {
        try {
            const response = await AXIOS.get(`/espacos?condominio_id=${usuario.condominio_id}`);
            setEspacos(response.data);

            formReserva.resetFields();
        } catch (error) {
            notification.error({
                placement: "bottomRight",
                description: error.message
            })
        }
    }

    async function reservar(dados) {
        try {
            dados.data = new Date(data).toLocaleDateString();
            const response = await AXIOS.post("/reservas", dados)

            if (response.data.type == "warning") {
                notification.warning({
                    placement: "bottomRight",
                    description: response.data.description
                })
                return;
            }

            notification.success({
                placement: "bottomRight",
                description: response.data.description
            });

            formReserva.resetFields();
            navigate("/minhas-reservas")


        } catch (error) {
            notification.error({
                placement: "bottomRight",
                description: error.message
            })
        }
    }

    useEffect(() => {
        buscarEspacos();
    }, [])

    return (
        <div className="bg-slate-100 h-screen flex flex-col">
            <div className="bg-primary shadow-lg p-4 text-white flex items-center justify-center relative">
                <div className="absolute left-3 flex items-center">
                    <button onClick={() => {
                        navigate(-1)
                    }}>
                        <LuArrowLeft
                            size={23}
                        />
                    </button>
                </div>
                <h1 className="text-lg font-bold">Reservas</h1>
            </div>
            <div className="p-4">
                <h1 className="text-lg font-bold mb-5">Espaços Disponíveis</h1>
                <div className="grid gap-3">
                    {
                        espacos.map(espaco => (
                            <div
                                onClick={() => {
                                    formReserva.setFieldValue("espaco_id", espaco.id);
                                    formReserva.setFieldValue("usuario_id", usuario.id);
                                    setEspacoSelecionado(espaco.nome)
                                    setMostrarForm(true);
                                }}
                                className="border border-slate-300 p-4 px-7 flex rounded-lg items-center gap-5 shadow-xs"
                            >
                                <LuImage
                                    size={20}
                                />
                                <div>
                                    <h1 className="font-bold text-sm">{espaco.nome}</h1>
                                    <h2 className="text-[10px] text-slate-500">Disponível para reserva</h2>
                                </div>
                                <div className="flex-1 flex justify-end">
                                    <MdKeyboardArrowRight
                                        size={25}
                                    />
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>

            <Drawer
                open={mostrarForm}
                onClose={() => setMostrarForm(!mostrarForm)}
            >
                <h1 className="text-xl font-bold">{espacoSelecionado}</h1>
                <div className="w-full h-60 flex justify-center items-center">
                    <LuImage
                        size={30}
                    />
                </div>
                <h1 className="font-semibold">Regras de uso:</h1>
                <h2 className="text-xs mt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto accusamus cupiditate fugit minima illo ducimus quae dolores dolorem voluptates aperiam, nobis obcaecati ea beatae fuga, rem adipisci ab asperiores provident?</h2>
                <h1 className="font-semibold mt-5 mb-1">Selecione a data:</h1>
                <Form
                    layout="vertical"
                    onFinish={reservar}
                    form={formReserva}
                >
                    <Form.Item hidden name={"espaco_id"}>
                        <Input />
                    </Form.Item>
                    <Form.Item hidden name={"usuario_id"}>
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name={"data"}
                    >
                        <DayPicker
                            mode="single"
                            selected={data}
                            onSelect={setData}
                            locale={ptBR}
                            showOutsideDays
                            weekStartsOn={0}
                            formatters={{
                                formatWeekdayName: (d) =>
                                    d.toLocaleDateString("pt-BR", { weekday: "short" })
                                        .replace(".", "")
                                        .toUpperCase(),
                            }}
                            classNames={{
                                month_caption: "flex justify-center py-2 text-lg",
                                nav: "absolute inset-x-0 top-0 flex justify-between px-2",
                                button_previous: "text-blue-700 p-2",
                                button_next: "text-blue-700 p-2",
                                weekday: "text-xs font-bold text-gray-500 pb-2",
                                day: "p-0",
                                day_button:
                                    "h-11  w-11 rounded-full text-gray-900 hover:bg-gray-100",
                                outside: "text-gray-400",
                                today: "text-blue-700 font-medium",
                                selected: "[&>button]:bg-blue-800 [&>button]:text-white",
                            }}
                        />
                    </Form.Item>
                    <div className="flex gap-2">
                        <Form.Item
                            label="Horário inicial"
                            name="horario_inicial"
                            getValueFromEvent={(event) => {
                                const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
                                return digits.length > 2
                                    ? `${digits.slice(0, 2)}:${digits.slice(2)}`
                                    : digits;
                            }}
                        >
                            <Input placeholder="HH:mm" maxLength={5} inputMode="numeric" />
                        </Form.Item>

                        <Form.Item
                            label="Horário final"
                            name="horario_final"
                            getValueFromEvent={(event) => {
                                const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
                                return digits.length > 2
                                    ? `${digits.slice(0, 2)}:${digits.slice(2)}`
                                    : digits;
                            }}
                        >
                            <Input placeholder="HH:mm" maxLength={5} inputMode="numeric" />
                        </Form.Item>
                    </div>
                    <Popconfirm
                        title="Aviso:"
                        description="Deseja realmente fazer essa reserva"
                        okText="Sim"
                        cancelText="Não"
                        onConfirm={() => {
                            formReserva.submit();
                        }}
                    >
                        <Button
                            type="primary"
                            shape="round"
                            className="w-full"
                        >Concordar e Continuar</Button>
                    </Popconfirm>
                </Form>
            </Drawer>
        </div>
    );
}

export default Reserva;