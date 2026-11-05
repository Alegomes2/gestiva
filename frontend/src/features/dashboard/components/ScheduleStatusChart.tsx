
import { useDashboardStats } from "../hooks/useDashboardStats";

export function ScheduleStatusChart() {
  const {
    scheduled,
    confirmed,
    completed,
    cancelled,
    totalSchedules,
  } = useDashboardStats();

  const statusData = [
    {
      label: "Agendados",
      value: scheduled,
      color: "bg-blue-500",
    },
    {
      label: "Confirmados",
      value: confirmed,
      color: "bg-emerald-500",
    },
    {
      label: "Concluídos",
      value: completed,
      color: "bg-violet-500",
    },
    {
      label: "Cancelados",
      value: cancelled,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="min-h-[360px] w-full rounded-xl border bg-card p-8 shadow-sm">
      <h2 className="text-lg font-semibold">
        Agendamentos por status
      </h2>

      <p className="mt-1 text-sm text-muted-foreground">
        Distribuição dos {totalSchedules} agendamentos cadastrados.
      </p>

      <div className="mt-8 space-y-7">
        {statusData.map((status) => {
          const percentage =
            totalSchedules > 0
              ? (status.value / totalSchedules) * 100
              : 0;

          return (
            <div key={status.label} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  {status.label}
                </span>

                <span className="text-sm text-muted-foreground">
                  {status.value} ({percentage.toFixed(0)}%)
                </span>
              </div>

              <div className="h-5 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${status.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
