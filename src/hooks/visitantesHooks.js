import { useMutation, useQuery } from "@tanstack/react-query";
import { AXIOS, QUERYCLIENT } from "../services"

export const useBuscarVisitantes = (query) => {
    return useQuery({
        queryKey: ["visitantes"],
        queryFn: async () => {
            const res = await AXIOS.get("/visitantes");
            if (!Array.isArray(res.data)) {
                throw new Error(
                    res.data?.description || "A API retornou uma resposta inválida ao buscar as visitantes."
                );
            }
            return res.data;
        }
    })
}

export const useCriarVisitante = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.post(`/visitantes`, dados, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["visitantes"]
            })
        }
    })
}

export const useEditarVisitante = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.put(`/visitantes/${dados.id}`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["visitantes"]
            })
        }
    })
}

export const useDeletarVisitante = () => {
    return useMutation({
        mutationFn: async (id) => {
            const res = await AXIOS.delete(`/visitantes/${id}`)
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["visitantes"]
            })
        }
    })
}