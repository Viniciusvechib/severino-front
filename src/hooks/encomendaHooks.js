import { useMutation, useQuery } from "@tanstack/react-query";
import { AXIOS, QUERYCLIENT } from "../services"

export const useBuscarEncomendas = (query) => {
    return useQuery({
        queryKey: ["encomendas"],
        queryFn: async () => {
            const res = await AXIOS.get(query);
            if (!Array.isArray(res.data)) {
                throw new Error(
                    res.data?.description || "A API retornou uma resposta inválida ao buscar as encomendas."
                );
            }
            return res.data;
        }
    })
}

export const useCriarEncomenda = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.post(`/encomendas`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["encomendas"]
            })
        }
    })
}



export const useDeletarEncomenda = () => {
    return useMutation({
        mutationFn: async (id) => {
            const res = await AXIOS.delete(`/encomendas/${id}`)
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["encomendas"]
            })
        }
    })
}
export const useEditarEncomenda = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.put(`/encomendas/${dados.id}`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["encomendas"]
            })
        }
    })
}