import type { Schedule } from "../types/schedule";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";

import { Pencil, Trash2 } from "lucide-react";

import { ScheduleStatusBadge } from "./ScheduleStatusBadge";

interface ScheduleTableProps {
    schedules: Schedule[];

    clients: {
        id: string;
        name: string;
    }[];

    onDelete: (id: string) => void;

    onEdit: (schedule: Schedule) => void;
}

export function ScheduleTable({
    schedules,
    clients,
    onDelete,
    onEdit,
}: ScheduleTableProps) {

    function getClientName(clientId: string) {
        const client = clients.find(
            (client) => client.id === clientId
        );

        return client?.name ?? "Cliente não encontrado";
    }


    function formatDate(date: string) {
        return new Date(`${date}T00:00:00`)
            .toLocaleDateString("pt-BR");
    }


    return (
        <div className="rounded-lg border">

            <table className="w-full">

                <thead>
                    <tr className="border-b">

                        <th className="p-3 text-left">
                            Cliente
                        </th>

                        <th className="p-3 text-left">
                            Serviço
                        </th>

                        <th className="p-3 text-left">
                            Data
                        </th>

                        <th className="p-3 text-left">
                            Horário
                        </th>

                        <th className="p-3 text-left">
                            Status
                        </th>

                        <th className="p-3 text-left">
                            Ações
                        </th>

                    </tr>
                </thead>


                <tbody>

                    {schedules.map((schedule) => (

                        <tr
                            key={schedule.id}
                            className="border-b"
                        >

                            <td className="p-3">
                                {getClientName(schedule.clientId)}
                            </td>


                            <td className="p-3">
                                {schedule.service}
                            </td>


                            <td className="p-3">
                                {formatDate(schedule.date)}
                            </td>


                            <td className="p-3">
                                {schedule.time}
                            </td>


                            <td className="p-3">
                                <ScheduleStatusBadge
                                    status={schedule.status}
                                />
                            </td>


                            <td className="p-3">

                                <div className="flex items-center gap-2">

                                    <Button
                                        variant="outline"
                                        size="icon"
                                        onClick={() => onEdit(schedule)}
                                        title="Editar agendamento"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </Button>


                                    <ConfirmDialog
                                        title="Excluir agendamento?"
                                        description={`Tem certeza que deseja excluir o agendamento de ${getClientName(schedule.clientId)}? Esta ação não poderá ser desfeita.`}
                                        onConfirm={() => onDelete(schedule.id)}
                                    >

                                        <Button
                                            variant="destructive"
                                            size="icon"
                                            title="Excluir agendamento"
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

        </div>
    );
}