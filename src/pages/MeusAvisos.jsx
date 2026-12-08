import { LuArrowLeft } from "react-icons/lu";
import { Navigate, useNavigate } from "react-router";
import CardAvisos from "../components/CardAvisos";
import { useBuscarAvisos } from "../hooks/avisosHooks";

const MeusAvisos = () => {
    const navigate = useNavigate();
    const usuario = JSON.parse(sessionStorage.getItem("usuario"));
    const {
        data: avisos = [],
        isFetched: avisosCarregou
    } = useBuscarAvisos(`/avisos?id=${usuario.id}`);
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
                <h1 className="text-lg font-bold">Avisos do Condomínio</h1>
            </div>
             <div className="grid gap-2 mt-15 p-4">
                {
                    avisosCarregou && avisos.length === 0 && (
                        <div className="mx-auto mt-16 flex max-w-sm flex-col items-center rounded-2xl border border-slate-200 bg-white px-8 py-10 text-center shadow-sm">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sky-50 text-primary">
                                <LuShoppingCart size={32} strokeWidth={1.8} />
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">
                                Nenhum aviso por aqui
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                Quando um novo aviso chegar, ela aparecerá nesta página.
                            </p>
                        </div>
                    )
                }
                {
                    avisosCarregou && avisos.map(aviso => (
                        <CardAvisos
                            key={aviso.id}
                            nome={aviso.nome}
                            dataHora={aviso.dataHora}
                            conteudo={aviso.conteudo}
                        />
                    ))
                }
            </div>
        </div>
    );
}

export default MeusAvisos;