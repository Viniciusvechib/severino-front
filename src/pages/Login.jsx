import { App, Button, Form, Input } from "antd";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ContextGeral } from "../contexts/ProviderGeral";
import { URL } from "../services";

const Login = () => {

    const { notification } = App.useApp();
    const { setToken } = useContext(ContextGeral);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    async function logar(dados){
        setLoading(true)
        const req = await fetch(`${URL}/login`,{
            method: "post",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(dados)
        });
        const res = await req.json();
        notification[res.type]({
            description: res.description
        })
        if(res.type == "success"){
            setToken(res.token);
            sessionStorage.setItem("token", res.token);
            sessionStorage.setItem("usuario", JSON.stringify(res.usuario));
            navigate("/home");
        }
        setLoading(false);
    }

    return (
        <div className="h-screen bg-primary flex flex-col">
            <div className="flex justify-center">
                <img className="w-40 py-20" src="./logo.webp" alt="" />
            </div>
            <div className="bg-white p-6 rounded-t-2xl flex-1">
                <h1 className="text-2xl font-semibold mb-5">Login</h1>
                <Form
                    onFinish={logar}
                >
                    <Form.Item
                        name={"email"}
                        rules={[
                            {
                                required: true,
                                message: "Campo obrigatório"
                            }
                        ]}
                    >
                        <Input
                            placeholder="E-mail"
                        />
                    </Form.Item>
                    <Form.Item
                        name={"senha"}
                        rules={[
                            {
                                required: true,
                                message: "Campo obrigatório"
                            }
                        ]}
                    >
                        <Input.Password
                            placeholder="Senha"
                        />
                    </Form.Item>
                    <Link className="text-center block">
                        Esqueci minha senha
                    </Link>
                    <Button loading={loading} className="w-full mt-5" type="primary" htmlType="submit" shape="round">Entrar</Button>
                </Form>
            </div>
        </div>
    );
}

export default Login;