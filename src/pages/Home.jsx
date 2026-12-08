import { LuBuilding, LuBuilding2 } from "react-icons/lu";
import Feed from "../components/Feed";
import Menu from "../components/Menu";
import { useNavigate } from "react-router";

const Home = () => {

    const usuario = JSON.parse(sessionStorage.getItem("usuario"));
    const navigate = useNavigate()
    return (
        <div className="bg-slate-100 h-screen flex flex-col">
            <div className="bg-[#f5ce43] p-5 pt-10 shadow-lg rounded-b-md">
                <img className="w-40" src="./severino_logo.png" alt="" />
                <div className="flex justify-between items-center mt-5">
                    <div>
                        <h1 onClick={() => {
                            navigate("/admin")
                        }} className="cursor-pointer">admin</h1>
                        <h1 className="text-xl font-bold ">{usuario.nome}</h1>
                        <h6>Proprietário</h6>
                    </div>
                    <img className="w-12 rounded-xl" src="logo.webp" alt="" />
                </div>
                <div className="flex gap-2 items-center mt-2">
                    <LuBuilding2 size={20} />
                    <h1 className="font-semibold">{usuario.condominio.nome}</h1>
                </div>
            </div>

            <div className="p-5 flex-1 overflow-auto">
                <h1 className="text-xl font-bold">Feed</h1>
                <div className="grid gap-5 mt-3">
                    <Feed
                        tipo={"Reserva Efetuada:"}
                        conteudo={"sala de jogos"}
                        data={"16/10/2026"}
                        status="aprovado"
                    />
                    <Feed
                        tipo={"Encomenda:"}
                        conteudo={"01 pacote marrom da eletrolux"}
                        data={"16/10/2026"}
                        status="aguardando retirada"
                    />
                    <Feed
                        tipo={"Encomenda:"}
                        conteudo={"01 pacote marrom da eletrolux"}
                        data={"16/10/2026"}
                        status="aguardando retirada"
                    />
                    <Feed
                        tipo={"Encomenda:"}
                        conteudo={"01 pacote marrom da eletrolux"}
                        data={"16/10/2026"}
                        status="aguardando retirada"
                    />
                    <Feed
                        tipo={"Encomenda:"}
                        conteudo={"01 pacote marrom da eletrolux"}
                        data={"16/10/2026"}
                        status="aguardando retirada"
                    />
                    <Feed
                        tipo={"Encomenda:"}
                        conteudo={"01 pacote marrom da eletrolux"}
                        data={"16/10/2026"}
                        status="aguardando retirada"
                    />
                </div>

            </div>

            <Menu />
        </div>
    );
}

export default Home;