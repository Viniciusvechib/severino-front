import { useMutation, useQuery } from "@tanstack/react-query";
import { AXIOS, QUERYCLIENT } from "../services"

export const useBuscarEspacos = (query) => {
    return useQuery({
        queryKey: ["espacos"],
        queryFn: async () => {
            const res = await AXIOS.get(query);
            if (!Array.isArray(res.data)) {
                throw new Error(
                    res.data?.description || "A API retornou uma resposta inválida ao buscar as espacos."
                );
            }
            return res.data;
        }
    })
}

export const useCriarEspaco = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.post(`/espacos`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["espacos"]
            })
        }
    })
}

export const useEditarEspaco = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.put(`/espacos/${dados.id}`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["espacos"]
            })
        }
    })
}

export const useDeletarEspaco = () => {
    return useMutation({
        mutationFn: async (id) => {
            const res = await AXIOS.delete(`/espacos/${id}`)
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["espacos"]
            })
        }
    })
}