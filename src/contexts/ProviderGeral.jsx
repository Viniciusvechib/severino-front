import { createContext, useState } from "react";

export const ContextGeral = createContext();

const ProviderGeral = ({children}) => {
    const [token, setToken] = useState(sessionStorage.getItem("token") || false);

    return (
        <ContextGeral.Provider value={{token, setToken}}>
            {children}
        </ContextGeral.Provider>
    );
}
 
export default ProviderGeral;