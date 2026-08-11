import type { ScheduleStatus } from "../types/schedule";

interface ScheduleStatusBadgeProps {
  status: ScheduleStatus;
}

const statusLabels: Record<ScheduleStatus, string> = {
  scheduled: "Agendado",
  confirmed: "Confirmado",
  completed: "Concluído",
  cancelled: "Cancelado",
};

export function ScheduleStatusBadge({
  status,
}: ScheduleStatusBadgeProps) {
  return (
    <span className="inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium">
      {statusLabels[status]}
    </span>
  );
}