import { ConfigProvider } from "antd";

const AntContext = ({ children }) => {
    return (
        <ConfigProvider
            theme={{
                token: {
                    colorPrimary: "#186c9f"
                }
            }}
        >
            {children}
        </ConfigProvider>
    );
}
 
export default AntContext;