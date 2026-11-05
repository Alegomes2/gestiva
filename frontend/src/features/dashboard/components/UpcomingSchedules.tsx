
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

import { useClients } from "@/features/clients/hooks/useClients";
import { useSchedule } from "@/features/schedule/hooks/useSchedule";
import { ScheduleStatusBadge } from "@/features/schedule/components/ScheduleStatusBadge";

export function UpcomingSchedules() {
  const { clients } = useClients();
  const { schedules } = useSchedule();

  const upcomingSchedules = useMemo(() => {
    const now = new Date();

    return schedules
      .filter((schedule) => {
        if (
          schedule.status === "completed" ||
          schedule.status === "cancelled"
        ) {
          return false;
        }

        const [year, month, day] = schedule.date
          .split("-")
          .map(Number);

        const [hour, minute] = schedule.time
          .split(":")
          .map(Number);

        const scheduleDate = new Date(
          year,
          month - 1,
          day,
          hour,
          minute
        );

        return scheduleDate >= now;
      })
      .sort((a, b) => {
        const dateA = `${a.date}T${a.time}`;
        const dateB = `${b.date}T${b.time}`;

        return dateA.localeCompare(dateB);
      })
      .slice(0, 5);
  }, [schedules]);

  return (
    <div className="min-h-[380px] w-full rounded-xl border bg-card p-8 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">
            Próximos agendamentos
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Seus próximos 5 atendimentos.
          </p>
        </div>

        <Link
          to="/schedule"
          className="text-sm font-medium text-primary hover:underline"
        >
          Ver agenda
        </Link>
      </div>

      {upcomingSchedules.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <CalendarDays className="h-8 w-8 text-muted-foreground" />

          <p className="text-sm text-muted-foreground">
            Nenhum agendamento futuro encontrado.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="pb-3 font-medium">Cliente</th>
                <th className="pb-3 font-medium">Serviço</th>
                <th className="pb-3 font-medium">Data</th>
                <th className="pb-3 font-medium">Horário</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {upcomingSchedules.map((schedule) => {
                const client = clients.find(
                  (client) => client.id === schedule.clientId
                );

                const [year, month, day] = schedule.date
                  .split("-")
                  .map(Number);

                const formattedDate = new Date(
                  year,
                  month - 1,
                  day
                ).toLocaleDateString("pt-BR");

                return (
                  <tr
                    key={schedule.id}
                    className="border-b last:border-0"
                  >
                    <td className="py-6 font-medium">
                      {client?.name ?? "Cliente não encontrado"}
                    </td>

                    <td className="py-6">
                      {schedule.service}
                    </td>

                    <td className="py-6">
                      {formattedDate}
                    </td>

                    <td className="py-6">
                      {schedule.time}
                    </td>

                    <td className="py-6">
                      <ScheduleStatusBadge status={schedule.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
