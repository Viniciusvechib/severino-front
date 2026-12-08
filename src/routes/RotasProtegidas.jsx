import { Navigate, useNavigate } from "react-router";
import { AXIOS } from "../services";
import { useContext } from "react";
import { ContextGeral } from "../contexts/ProviderGeral";
import { App } from "antd";

const RotasProtegidas = ({ children }) => {

    const { token } = useContext(ContextGeral);
    const { notification } = App.useApp();
    const navigate = useNavigate();

    AXIOS.interceptors.request.use(
        function (config) {
            config.headers.Authorization = `Bearer ${token}`;
            return config;
        },
        function (error) {
            // Do something with request error
            return Promise.reject(error);
        }
    );

    AXIOS.interceptors.response.use(
        function (response) {
            // Any status code that lie within the range of 2xx cause this function to trigger
            // Do something with response data
            return response;
        },
        function (error) {
            // Any status codes that falls outside the range of 2xx cause this function to trigger
            // Do something with response error
            if (error.status == 401) {
                notification.warning({
                    placement: "bottomRight",
                    title: "Aviso: ",
                    description: "Token expirado"
                });
                navigate("/");
            }
            return Promise.reject(error);
        }
    );

    return token ? children : <Navigate to="/" />;
}

export default RotasProtegidas;