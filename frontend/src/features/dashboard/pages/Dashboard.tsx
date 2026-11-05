

import {
  Users,
  CalendarDays,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";

import { useDashboardStats } from "../hooks/useDashboardStats";
import { ScheduleStatusChart } from "../components/ScheduleStatusChart";
import { UpcomingSchedules } from "../components/UpcomingSchedules";

export function Dashboard() {
  const {
    totalClients,
    totalSchedules,
    confirmed,
    completed,
  } = useDashboardStats();

  const cards = [
    {
      title: "Clientes",
      value: totalClients,
      icon: Users,
      description: "Total de clientes cadastrados",
    },
    {
      title: "Agendamentos",
      value: totalSchedules,
      icon: CalendarDays,
      description: "Total de agendamentos",
    },
    {
      title: "Confirmados",
      value: confirmed,
      icon: CalendarCheck,
      description: "Agendamentos confirmados",
    },
    {
      title: "Concluídos",
      value: completed,
      icon: CheckCircle2,
      description: "Atendimentos concluídos",
    },
  ];

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Cabeçalho */}
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-muted-foreground">
          Acompanhe seus resultados em tempo real.
        </p>
      </div>

      {/* Indicadores */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {card.title}
                </p>

                <Icon className="h-5 w-5 text-primary" />
              </div>

              <strong className="mt-3 block text-3xl font-bold">
                {card.value}
              </strong>

              <p className="mt-2 text-xs text-muted-foreground">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Gráfico e próximos agendamentos */}
      <div className="grid w-full min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="min-w-0">
          <ScheduleStatusChart />
        </div>

        <div className="min-w-0">
          <UpcomingSchedules />
        </div>
      </div>
    </div>
  );
}
