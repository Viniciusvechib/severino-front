import { LuCheck, LuCircleCheck } from "react-icons/lu";

const Feed = ({ tipo, conteudo, data, status }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow">
            <h6
                className="uppercase"
            >
                <span className="font-bold capitalize">{tipo}</span> {conteudo}
            </h6>
            <h1>Data: {data}</h1>
            <div className="flex items-center gap-2">
                <LuCircleCheck className="text-green-500" />
                <h1 className="text-green-500">{status}</h1>
            </div>
        </div>
    );
}

export default Feed;