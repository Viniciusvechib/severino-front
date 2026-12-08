import { LuArrowLeft, LuShoppingCart } from "react-icons/lu";
import { useNavigate } from "react-router";
import CardEncomendas from "../components/CardEncomendas";
import { useBuscarEncomendas } from "../hooks/encomendaHooks";

const MinhasEncomendas = () => {
    const navigate = useNavigate();
    const usuario = JSON.parse(sessionStorage.getItem("usuario"));
    const {
        data: encomendas = [],
        isFetched: encomendasCarregou
    } = useBuscarEncomendas(`/encomendas?id=${usuario.id}`);
    return (
        <div>
            <div className="bg-primary shadow-lg p-4 text-white flex items-center justify-center fixed w-full top-0 left-0 z-10">
                <div className="absolute left-3 flex items-center">
                    <button onClick={() => {
                        navigate(-1)
                    }}>
                        <LuArrowLeft
                            size={23}
                        />
                    </button>
                </div>
                <h1 className="text-lg font-bold">Encomendas</h1>
            </div>
            <div className="grid gap-2 mt-15 p-4">
                {
                    encomendasCarregou && encomendas.length === 0 && (
                        <div className="mx-auto mt-16 flex max-w-sm flex-col items-center rounded-2xl border border-slate-200 bg-white px-8 py-10 text-center shadow-sm">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sky-50 text-primary">
                                <LuShoppingCart size={32} strokeWidth={1.8} />
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Nenhuma encomenda por aqui
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                Quando uma nova encomenda chegar, ela aparecerá nesta página.
                            </p>
                        </div>
                    )
                }
                {
                    encomendasCarregou && encomendas.map(encomenda => (
                        <CardEncomendas
                            key={encomenda.id}
                            nome={encomenda.nome}
                            dataHora={encomenda.dataHora}
                            status={encomenda.status}
                            foto={encomenda.foto}
                        />
                    ))
                }
            </div>
        </div>
    );
}

export default MinhasEncomendas;