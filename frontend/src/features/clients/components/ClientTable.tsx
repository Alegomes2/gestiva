import type { Client } from "../types/client";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { Pencil, Trash2 } from "lucide-react";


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
                                <div className="flex items-center gap-2">

                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => onEdit(client)}
                                        title="Editar cliente"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </Button>

                                    <ConfirmDialog
                                        title="Excluir cliente?"
                                        description={`Tem certeza que deseja excluir ${client.name}? Esta ação não poderá ser desfeita.`}
                                        onConfirm={() => onDelete(client.id)}
                                    >
                                        <Button
                                            variant="destructive"
                                            size="icon"
                                            title="Excluir cliente"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </ConfirmDialog>

                                </div>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div >
    );
}