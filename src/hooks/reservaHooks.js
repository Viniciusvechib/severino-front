import { useMutation, useQuery } from "@tanstack/react-query";
import { AXIOS, QUERYCLIENT } from "../services"

export const useBuscarReservas = (query) => {
    return useQuery({
        queryKey: ["reservas"],
        queryFn: async () => {
            const res = await AXIOS.get(query);
            if (!Array.isArray(res.data)) {
                throw new Error(
                    res.data?.description || "A API retornou uma resposta inválida ao buscar as reservas."
                );
            }
            return res.data;
        }
    })
}



export const useDeletarReserva = () => {
    return useMutation({
        mutationFn: async (id) => {
            const res = await AXIOS.delete(`/reservas/${id}`)
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["reservas"]
            })
        }
    })
}
export const useEditarReserva = () => {
    return useMutation({
        mutationFn: async (dados) => {
            const res = await AXIOS.put(`/reservas/${dados.id}`, dados);
            return res.data;
        },
        onSuccess: () => {
            QUERYCLIENT.invalidateQueries({
                queryKey: ["reservas"]
            })
        }
    })
}