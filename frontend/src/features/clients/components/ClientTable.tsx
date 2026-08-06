import type { Client } from "../types/client";


interface ClientTableProps {
    clients: Client[];
    onDelete: (id: string) => void;
    onEdit: (client: Client) => void;
}


export function ClientTable({
    clients,
    onDelete,
    onEdit,
}: ClientTableProps) {


    return (
        <div className="rounded-lg border">

            <table className="w-full">

                <thead>
                    <tr className="border-b">

                        <th className="p-3 text-left">
                            Nome
                        </th>

                        <th className="p-3 text-left">
                            Email
                        </th>

                        <th className="p-3 text-left">
                            Telefone
                        </th>

                        <th className="p-3 text-left">
                            Criado em
                        </th>

                        <th className="p-3 text-left">
                            Ações
                        </th>

                    </tr>
                </thead>


                <tbody>

                    {clients.map((client) => (

                        <tr
                            key={client.id}
                            className="border-b"
                        >

                            <td className="p-3">
                                {client.name}
                            </td>


                            <td className="p-3">
                                {client.email}
                            </td>


                            <td className="p-3">
                                {client.phone}
                            </td>


                            <td className="p-3">
                                {client.createdAt.toLocaleDateString()}
                            </td>


                            <td className="p-3">
                                <button
                                    onClick={() => {

                                        onEdit(client);
                                    }}
                                >
                                    Editar
                                </button>

                                <button
                                    className="ml-3"
                                    onClick={() => {

                                        onDelete(client.id);
                                    }}
                                >
                                    Excluir
                                </button>
                            </td>


                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}