import { useMutation, useQuery } from "@tanstack/react-query";
import { AXIOS, QUERYCLIENT } from "../services"

export const useBuscarCondominios = (query) => {
    return useQuery({
        queryKey: ["condominios"],
        queryFn: async () => {
            const res = await AXIOS.get(query);
            if (!Array.isArray(res.data)) {
                throw new Error(
                    res.data?.description || "A API retornou uma resposta inválida ao buscar os condominios."
                );
            }
            return res.data;
        }
    })
}

export const useCriarCondominio = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.post(`/condominios`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["condominios"]
            })
        }
    })
}

export const useEditarCondominio = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.put(`/condominios/${dados.id}`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["condominios"]
            })
        }
    })
}

export const useDeletarCondominio = () => {
    return useMutation({
        mutationFn: async (id) => {
            const res = await AXIOS.delete(`/condominios/${id}`)
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["condominios"]
            })
        }
    })
}