import { Skeleton } from "antd";
import { useBuscarDashboard } from "../../hooks/usuarioHooks";

const coresGrafico = ["#0ea5e9", "#8b5cf6", "#f59e0b", "#10b981", "#f43f5e", "#6366f1"];

const criarCaminhoFatia = (inicio, fim, raio = 100) => {
    const centro = 110;
    const ponto = (angulo) => {
        const radianos = (angulo * Math.PI) / 180;
        return [centro + raio * Math.cos(radianos), centro + raio * Math.sin(radianos)];
    };
    const [xInicial, yInicial] = ponto(inicio);
    const [xFinal, yFinal] = ponto(fim);

    if (fim - inicio >= 359.999) {
        const [xMeio, yMeio] = ponto(inicio + 180);
        return `M ${centro} ${centro} L ${xInicial} ${yInicial} A ${raio} ${raio} 0 1 1 ${xMeio} ${yMeio} A ${raio} ${raio} 0 1 1 ${xInicial} ${yInicial} Z`;
    }

    const arcoGrande = fim - inicio > 180 ? 1 : 0;
    return `M ${centro} ${centro} L ${xInicial} ${yInicial} A ${raio} ${raio} 0 ${arcoGrande} 1 ${xFinal} ${yFinal} Z`;
};

const GraficoPizza = ({ titulo, itens: dados, campoQuantidade, unidade, carregando }) => {
    const itens = (dados ?? []).map((item) => ({
        ...item,
        quantidade: Number.isFinite(Number(item[campoQuantidade])) ? Math.max(0, Number(item[campoQuantidade])) : 0,
    }));
    const total = itens.reduce((soma, item) => soma + item.quantidade, 0);
    let anguloInicial = -90;

    return (
        <section className="rounded-xl border border-slate-300 p-4">
            <h2 className="text-sm font-bold uppercase text-primary">{titulo}</h2>
            {!carregando ? (
                <div className="mt-4 flex min-h-56 items-center justify-center">
                    <Skeleton.Node active style={{ width: 220, height: 220 }} />
                </div>
            ) : total > 0 ? (
                <div className="mt-4 flex flex-col items-center gap-6 xl:flex-row">
                    <svg
                        className="h-56 w-56 shrink-0"
                        viewBox="0 0 220 220"
                        role="img"
                        aria-label={`Gráfico pizza de ${titulo.toLowerCase()}`}
                    >
                        {itens.map((item, index) => {
                            if (item.quantidade === 0) return null;

                            const anguloFinal = anguloInicial + (item.quantidade / total) * 360;
                            const caminho = criarCaminhoFatia(anguloInicial, anguloFinal);
                            anguloInicial = anguloFinal;

                            return (
                                <path
                                    key={item.id ?? item.nome}
                                    d={caminho}
                                    fill={coresGrafico[index % coresGrafico.length]}
                                >
                                    <title>{`${item.nome}: ${item.quantidade} ${unidade}`}</title>
                                </path>
                            );
                        })}
                    </svg>
                    <ul className="flex flex-col gap-3">
                        {itens.map((item, index) => (
                            <li key={item.id ?? item.nome} className="flex items-center gap-2 text-sm text-slate-700">
                                <span
                                    className="h-3 w-3 shrink-0 rounded-full"
                                    style={{ backgroundColor: coresGrafico[index % coresGrafico.length] }}
                                    aria-hidden="true"
                                />
                                <span>{item.nome}</span>
                                <span className="font-semibold">{item.quantidade}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <p className="mt-4 text-sm text-slate-500">Nenhuma {unidade} encontrada.</p>
            )}
        </section>
    );
};

const Dashboard = () => {
    const { data: dados, isFetched: dadosLoading } = useBuscarDashboard();

    return (
        <div>
            <div className="grid grid-cols-4 gap-4">
                <div className="p-4 border border-slate-300 rounded-xl">
                    <h6 className="text-xs uppercase font-bold text-primary text-pretty">Condomínios</h6>
                    <h2 className="text-3xl">{dadosLoading ? dados?.condominios : (
                        <Skeleton.Node
                            style={{
                                width: '50px',
                                height: 24
                            }}
                            active
                        />
                    )}</h2>
                </div>
                <div className="p-4 border border-slate-300 rounded-xl">
                    <h6 className="text-xs uppercase font-bold text-primary text-pretty">Usuários</h6>
                    <h2 className="text-3xl">
                        {
                            dadosLoading ? dados?.usuarios : (
                                <Skeleton.Node
                                    style={{
                                        width: '50px',
                                        height: 24
                                    }}
                                    active
                                />
                            )
                        }
                    </h2>
                </div>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <GraficoPizza
                    titulo="Reservas por condomínio"
                    itens={dados?.reservasPorCondominio ?? dados?.reservaPorCondominio}
                    campoQuantidade="reservas"
                    unidade="reservas"
                    carregando={dadosLoading}
                />
                <GraficoPizza
                    titulo="Encomendas por condomínio"
                    itens={dados?.encomendasPorCondominios}
                    campoQuantidade="encomendas"
                    unidade="encomendas"
                    carregando={dadosLoading}
                />
            </div>
        </div>
    );
}

export default Dashboard;