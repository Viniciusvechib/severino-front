import { useMutation, useQuery } from "@tanstack/react-query";
import { AXIOS, QUERYCLIENT } from "../services"

export const useBuscarAvisos = (query) => {
    return useQuery({
        queryKey: ["avisos"],
        queryFn: async () => {
            const res = await AXIOS.get(query);
            if (!Array.isArray(res.data)) {
                throw new Error(
                    res.data?.description || "A API retornou uma resposta inválida ao buscar as avisos."
                );
            }
            return res.data;
        }
    })
}

export const useCriarAviso = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.post(`/avisos`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["avisos"]
            })
        }
    })
}



export const useDeletarAviso = () => {
    return useMutation({
        mutationFn: async (id) => {
            const res = await AXIOS.delete(`/avisos/${id}`)
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["avisos"]
            })
        }
    })
}
export const useEditarAviso = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.put(`/avisos/${dados.id}`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["avisos"]
            })
        }
    })
}