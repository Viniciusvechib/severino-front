import { useMutation, useQuery } from "@tanstack/react-query";
import { AXIOS, QUERYCLIENT } from "../services"

export const useBuscarUsuarios = (query) => {
    return useQuery({
        queryKey: ["usuarios"],
        queryFn: async () => {
            const res = await AXIOS.get(query);
            if (!Array.isArray(res.data)) {
                throw new Error(
                    res.data?.description || "A API retornou uma resposta inválida ao buscar as usuarios."
                );
            }
            return res.data;
        }
    })
}

export const useBuscarDashboard = () => {
    return useQuery({
        queryKey: ["dashboard"],
        queryFn: async () => {
            const res = await AXIOS.get("/dashboard");          
            return res.data;
        }
    })
}

export const useCriarUsuario = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.post(`/usuarios`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["usuarios"]
            })
        }
    })
}

export const useEditarUsuario = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.put(`/usuarios/${dados.id}`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["usuarios"]
            })
        }
    })
}

export const useDeletarUsuario = () => {
    return useMutation({
        mutationFn: async (id) => {
            const res = await AXIOS.delete(`/usuarios/${id}`)
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["usuarios"]
            })
        }
    })
}