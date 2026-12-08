import { App, Button, Drawer, Form, Input, Popconfirm } from "antd";
import { useState } from "react";
import { LuCalendar, LuClock, LuEllipsisVertical, LuImage, LuPencil, LuTrash2 } from "react-icons/lu";
import { useDeletarReserva, useEditarReserva } from "../hooks/reservaHooks";
import { DayPicker } from "react-day-picker";
import { ptBR } from "date-fns/locale";

function converterDataParaDate(data) {
    const dataBrasileira = data.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (dataBrasileira) {
        return new Date(
            Number(dataBrasileira[3]),
            Number(dataBrasileira[2]) - 1,
            Number(dataBrasileira[1])
        );
    }

    const dataIso = data.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (dataIso) {
        return new Date(
            Number(dataIso[1]),
            Number(dataIso[2]) - 1,
            Number(dataIso[3])
        );
    }

    return new Date(data);
}

const Card = ({ titulo, data, horario, id, espaco_id, usuario_id }) => {
    const [mostrarIcones, setMostrarIcones] = useState(false);
    const { notification } = App.useApp();
    const { mutate: editarReserva } = useEditarReserva();
    const { mutate: deletarReserva } = useDeletarReserva();
    const [mostrarForm, setMostrarForm] = useState(false);
    const [dia, setDia] = useState(new Date());
    const [formReserva] = Form.useForm();

    function editar(dados) {
        editarReserva({
            ...dados,
            data: dia.toLocaleDateString("pt-BR")
        }, {
            onSuccess: ({ type, description }) => {
                notification[type]({
                    description,
                    placement: "bottomRight"
                })
                setMostrarForm(false);
            },
            onError: (error) => {
                notification[error.response.data.type]({
                    description: error.response.data.description,
                    placement: "bottomRight"
                })
            }
        })
    }
    
    async function deletar(id) {
        deletarReserva(id, {
            onSuccess: ({ type, description }) => {
                notification[type]({
                    description,
                    placement: "bottomRight"
                })
            },
            onError: (error) => {
                notification[error.response.data.type]({
                    description: error.response.data.description,
                    placement: "bottomRight"
                })
            }
        })
    }

    return (
        <div className="border border-slate-300 bg-white px-4 flex rounded-lg items-center shadow-xs relative overflow-hidden">
            <LuImage
                size={40}
                className="w-15 pr-4 text-slate-400"
            />
            <div className="flex-1  p-4">
                <h1 className="font-bold text-sm">{titulo}</h1>
                {/* <Tag variant="outlined" color={"blue"} className="text-[10px]!">{status}</Tag> */}
                <div className="flex items-center gap-2 text-xs mt-2">
                    <LuCalendar />
                    {data}
                </div>
                <div className="flex items-center gap-2 text-xs">
                    <LuClock />
                    {horario}
                </div>
            </div>
            <div className="flex items-center relative">
                <LuEllipsisVertical onClick={() => setMostrarIcones(!mostrarIcones)} />
                <div className={`flex gap-2 absolute duration-200 ${mostrarIcones ? '-left-12' : 'left-10'}`}>
                    <div className="bg-yellow-300 h-7 w-7 p-1 flex items-center justify-center rounded-full">
                        <LuPencil size={15} onClick={() => {
                        const [horarioInicial, horarioFinal] = horario.split(" - ");
                        formReserva.setFieldsValue({
                            id,
                            espaco_id,
                            usuario_id,
                            horario_inicial: horarioInicial,
                            horario_final: horarioFinal
                        });
                        setDia(converterDataParaDate(data))
                        setMostrarForm(true)
                    }}/>
                    </div>
                    <Popconfirm
                        title="Aviso:"
                        description="Deseja realmente deletar essa reserva?"
                        okText="Sim"
                        cancelText="Não"
                        onConfirm={() => {
                            deletar(id)
                        }}
                    >
                        <div className="bg-red-500 h-7 w-7 p-1 flex items-center justify-center rounded-full">
                            <LuTrash2 size={15} />
                        </div>
                    </Popconfirm>
                </div>
            </div>
            <Drawer
                open={mostrarForm}
                onClose={() => setMostrarForm(false)}
            >
                <h1 className="text-xl font-bold">Editar</h1>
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
                    onFinish={editar}
                    form={formReserva}
                >
                    <Form.Item hidden name={"id"}>
                        <Input />
                    </Form.Item>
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
                            selected={dia}
                            onSelect={setDia}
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
                        description="Deseja realmente editar essa reserva"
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

export default Card;